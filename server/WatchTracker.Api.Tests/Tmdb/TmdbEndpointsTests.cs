using System.Net;
using System.Net.Http.Headers;
using System.Text.Json.Nodes;
using System.Web;
using Microsoft.Extensions.Caching.Hybrid;
using Microsoft.Extensions.DependencyInjection;

namespace WatchTracker.Api.Tests.Tmdb;

public class TmdbEndpointsTests : IClassFixture<ApiFactory>, IAsyncLifetime
{
    // A show as TMDB's /3/tv/{id} answers.
    private const string ShowJson = """
        {
          "id": 1396, "name": "Breaking Bad", "first_air_date": "2008-01-20", "genres": [{ "id": 18, "name": "Drama" }],
          "number_of_seasons": 5, "number_of_episodes": 62, "last_air_date": "2013-09-29", "status": "Ended",
          "watch/providers": {
            "results": { "NO": { "flatrate": [{ "provider_name": "Netflix", "display_priority": 3 }] } }
          }
        }
        """;

    private readonly ApiFactory factory;

    public TmdbEndpointsTests(ApiFactory factory) => this.factory = factory;

    // The tests share the fake TMDB and the API's cache, so each one starts with TMDB answering 200,
    // no requests and nothing cached.
    public async ValueTask InitializeAsync()
    {
        factory.Tmdb.StatusCode = HttpStatusCode.OK;
        factory.Tmdb.Requests.Clear();
        await factory.Services.GetRequiredService<HybridCache>().RemoveByTagAsync("*", TestContext.Current.CancellationToken);
    }

    public ValueTask DisposeAsync() => ValueTask.CompletedTask;

    // The app's TMDB token and its share of TMDB's rate limit are for logged-in users only.
    [Theory]
    [InlineData("/api/tmdb/shows?query=severance")]
    [InlineData("/api/tmdb/shows/1396")]
    public async Task TmdbEndpoints_WithoutALogin_Are401(string path)
    {
        var response = await factory.CreateClient().GetAsync(path, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    // Each user has their own limit, so one user's script can't use up TMDB's limit for the app.
    [Fact]
    public async Task TmdbEndpoints_AreLimitedTo300CallsAMinutePerUser()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        factory.Tmdb.ResponseJson = ShowJson;
        var client = await factory.CreateLoggedInClientAsync();
        var anotherUser = await factory.CreateLoggedInClientAsync();

        for (var call = 1; call <= 300; call++)
        {
            Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/tmdb/shows/1396", cancellationToken)).StatusCode);
        }

        // Search shares the limit with the details.
        var overTheLimit = await client.GetAsync("/api/tmdb/shows?query=severance", cancellationToken);
        var fromAnotherUser = await anotherUser.GetAsync("/api/tmdb/shows/1396", cancellationToken);

        Assert.Equal(HttpStatusCode.TooManyRequests, overTheLimit.StatusCode);
        Assert.Equal(HttpStatusCode.OK, fromAnotherUser.StatusCode);
    }

    // An & in the query must reach TMDB as part of it, not start a parameter of its own.
    [Fact]
    public async Task SearchShows_AsksTmdbWithTheQueryAndTheToken()
    {
        var client = await factory.CreateLoggedInClientAsync();

        var response = await client.GetAsync("/api/tmdb/shows?query=Law%20%26%20Order", TestContext.Current.CancellationToken);

        response.EnsureSuccessStatusCode();
        var request = factory.Tmdb.Requests[^1];
        Assert.Equal("https://api.themoviedb.org/3/search/tv", request.RequestUri!.GetLeftPart(UriPartial.Path));
        Assert.Equal("Law & Order", HttpUtility.ParseQueryString(request.RequestUri.Query)["query"]);
        Assert.Equal("Bearer test-token", request.Headers.Authorization?.ToString());
    }

    // TMDB's snake_case fields become the API's, in TMDB's order, and a missing date is left out.
    [Fact]
    public async Task SearchShows_ReturnsTmdbsShows()
    {
        factory.Tmdb.ResponseJson = """
            {
              "page": 1,
              "results": [
                {
                  "id": 95396, "name": "Severance", "original_name": "Severance", "first_air_date": "2022-02-17",
                  "origin_country": ["US"], "genre_ids": [], "poster_path": "/poster.jpg", "backdrop_path": "/backdrop.jpg",
                  "overview": "Mark leads a team of office workers…", "popularity": 50.1
                },
                {
                  "id": 300001, "name": "Untitled Severance Spin-off", "first_air_date": "",
                  "origin_country": [], "genre_ids": [], "poster_path": null, "backdrop_path": null
                }
              ],
              "total_pages": 1,
              "total_results": 2
            }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var json = await client.GetStringAsync("/api/tmdb/shows?query=severance", TestContext.Current.CancellationToken);

        AssertJsonEquals("""
            [
              {
                "tmdbId": 95396, "title": "Severance", "firstAirDate": "2022-02-17",
                "originCountries": ["US"], "genres": [], "posterPath": "/poster.jpg", "backdropPath": "/backdrop.jpg"
              },
              { "tmdbId": 300001, "title": "Untitled Severance Spin-off", "originCountries": [], "genres": [] }
            ]
            """, json);
    }

    // TMDB's search sends the genres' ids only. They become TMDB's names in TMDB's order, and an id
    // the API doesn't know is left out rather than failing the search.
    [Fact]
    public async Task SearchShows_ReturnsTheGenresByName()
    {
        factory.Tmdb.ResponseJson = """
            {
              "results": [
                {
                  "id": 1399, "name": "Game of Thrones", "first_air_date": "2011-04-17", "origin_country": ["US"],
                  "genre_ids": [10765, 18, 99999, 10759], "poster_path": null, "backdrop_path": null
                }
              ]
            }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var json = await client.GetStringAsync("/api/tmdb/shows?query=thrones", TestContext.Current.CancellationToken);

        var genres = JsonNode.Parse(json)![0]!["genres"]!.ToJsonString();
        AssertJsonEquals("""["Sci-Fi & Fantasy", "Drama", "Action & Adventure"]""", genres);
    }

    // Without append_to_response the streaming services would be missing from TMDB's answer.
    [Fact]
    public async Task GetShow_AsksTmdbForTheShowWithItsStreamingServices()
    {
        factory.Tmdb.ResponseJson = ShowJson;
        var client = await factory.CreateLoggedInClientAsync();

        var response = await client.GetAsync("/api/tmdb/shows/1396", TestContext.Current.CancellationToken);

        response.EnsureSuccessStatusCode();
        var request = factory.Tmdb.Requests[^1];
        Assert.Equal("https://api.themoviedb.org/3/tv/1396", request.RequestUri!.GetLeftPart(UriPartial.Path));
        Assert.Equal("watch/providers", HttpUtility.ParseQueryString(request.RequestUri.Query)["append_to_response"]);
    }

    // Norway's services with their types, by TMDB's display_priority across the lists, each once
    // with its cheapest type; never rent or buy, nor another country's. The genres by the app's
    // names, as in the search, so an own show in Search has the same lines as TMDB's results.
    [Fact]
    public async Task GetShow_ReturnsTheShowWithNorwaysStreamingServices()
    {
        factory.Tmdb.ResponseJson = """
            {
              "id": 112306, "name": "Helt ramme sporter", "first_air_date": "2019-01-04",
              "genres": [{ "id": 35, "name": "Comedy" }, { "id": 99999, "name": "Sports" }, { "id": 10767, "name": "Talk" }],
              "number_of_seasons": 4, "number_of_episodes": 17,
              "last_air_date": "2026-10-30", "status": "Returning Series",
              "networks": [{ "id": 1, "name": "NRK1" }],
              "watch/providers": {
                "results": {
                  "NO": {
                    "link": "https://www.themoviedb.org/tv/112306/watch?locale=NO",
                    "flatrate": [
                      { "provider_id": 578, "provider_name": "Strim", "display_priority": 28 },
                      { "provider_id": 8, "provider_name": "Netflix", "display_priority": 3 },
                      { "provider_id": 383, "provider_name": "TV 2 Play", "display_priority": 10 }
                    ],
                    "free": [{ "provider_id": 442, "provider_name": "NRK TV", "display_priority": 14 }],
                    "ads": [{ "provider_id": 383, "provider_name": "TV 2 Play", "display_priority": 10 }],
                    "rent": [{ "provider_id": 2, "provider_name": "Apple TV", "display_priority": 1 }],
                    "buy": [{ "provider_id": 2, "provider_name": "Apple TV", "display_priority": 1 }]
                  },
                  "SE": {
                    "flatrate": [{ "provider_id": 493, "provider_name": "SVT Play", "display_priority": 2 }]
                  }
                }
              }
            }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var json = await client.GetStringAsync("/api/tmdb/shows/112306", TestContext.Current.CancellationToken);

        var show = JsonNode.Parse(json)!;
        AssertJsonEquals("""["Comedy", "Talk"]""", show["genres"]!.ToJsonString());
        AssertJsonEquals("""
            [
              { "name": "Netflix", "type": "subscription" },
              { "name": "TV 2 Play", "type": "ads" },
              { "name": "NRK TV", "type": "free" },
              { "name": "Strim", "type": "subscription" }
            ]
            """, show["streamingServices"]!.ToJsonString());
    }

    // The show page's fields from the same call, TMDB's names become the API's: the specials,
    // season 0, are left out, and an original title the same as the title too.
    [Fact]
    public async Task GetShow_ReturnsWhatTheShowPageNeeds()
    {
        factory.Tmdb.ResponseJson = """
            {
              "id": 259909, "name": "Dexter: Resurrection", "original_name": "Dexter: Resurrection",
              "overview": "Dexter Morgan chases a missing Harrison to New York City.",
              "poster_path": "/o2Oyi3boT100bY5kCP4MBiTeetO.jpg", "backdrop_path": "/vcpj6rRDS93ImHCLPY8bwBuFGjR.jpg",
              "type": "Scripted", "vote_average": 8.542, "vote_count": 840,
              "first_air_date": "2025-07-13", "last_air_date": "2026-12-20", "status": "Returning Series",
              "genres": [{ "id": 80, "name": "Crime" }, { "id": 18, "name": "Drama" }],
              "number_of_seasons": 2, "number_of_episodes": 20,
              "seasons": [
                { "air_date": "2026-02-17", "episode_count": 3, "name": "Specials", "season_number": 0 },
                { "air_date": "2025-07-13", "episode_count": 10, "name": "Season 1", "season_number": 1 },
                { "air_date": "2026-11-01", "episode_count": 10, "name": "Season 2", "season_number": 2 }
              ],
              "last_episode_to_air": { "name": "Rule Number One", "air_date": "2026-12-20", "episode_number": 8, "season_number": 2 },
              "next_episode_to_air": { "name": "Credit Where Credit is Due", "air_date": "2026-12-27", "episode_number": 9, "season_number": 2 },
              "networks": [{ "id": 6631, "name": "Paramount+ with Showtime", "origin_country": "US" }],
              "watch/providers": {
                "results": { "NO": { "flatrate": [{ "provider_name": "SkyShowtime", "display_priority": 5, "logo_path": "/skyshowtime-logo.png" }] } }
              }
            }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var json = await client.GetStringAsync("/api/tmdb/shows/259909", TestContext.Current.CancellationToken);

        AssertJsonEquals("""
            {
              "tmdbId": 259909, "title": "Dexter: Resurrection",
              "overview": "Dexter Morgan chases a missing Harrison to New York City.",
              "posterPath": "/o2Oyi3boT100bY5kCP4MBiTeetO.jpg", "backdropPath": "/vcpj6rRDS93ImHCLPY8bwBuFGjR.jpg",
              "type": "Scripted", "voteAverage": 8.542, "voteCount": 840,
              "firstAirDate": "2025-07-13", "lastAirDate": "2026-12-20", "status": "Returning Series",
              "genres": ["Crime", "Drama"], "numberOfSeasons": 2, "numberOfEpisodes": 20,
              "seasons": [
                { "number": 1, "episodeCount": 10, "airDate": "2025-07-13" },
                { "number": 2, "episodeCount": 10, "airDate": "2026-11-01" }
              ],
              "lastEpisodeToAir": { "season": 2, "episode": 8, "airDate": "2026-12-20" },
              "nextEpisodeToAir": { "season": 2, "episode": 9, "airDate": "2026-12-27" },
              "networkCountry": "US",
              "streamingServices": [{ "name": "SkyShowtime", "type": "subscription", "logoPath": "/skyshowtime-logo.png" }]
            }
            """, json);
    }

    // The show page shows the original title under the English one when it differs.
    [Fact]
    public async Task GetShow_ReturnsTheOriginalTitle_WhenItDiffers()
    {
        factory.Tmdb.ResponseJson = """
            {
              "id": 93405, "name": "Squid Game", "original_name": "오징어 게임", "type": "Scripted",
              "genres": [], "status": "Ended", "watch/providers": { "results": {} }
            }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var json = await client.GetStringAsync("/api/tmdb/shows/93405", TestContext.Current.CancellationToken);

        Assert.Equal("오징어 게임", JsonNode.Parse(json)!["originalTitle"]?.GetValue<string>());
    }

    // Every search result fetches its show's details; one seen again within the hour comes from the
    // browser's cache, not TMDB.
    [Fact]
    public async Task GetShow_LetsTheBrowserReuseItForAnHour()
    {
        factory.Tmdb.ResponseJson = ShowJson;
        var client = await factory.CreateLoggedInClientAsync();

        var response = await client.GetAsync("/api/tmdb/shows/1396", TestContext.Current.CancellationToken);

        response.EnsureSuccessStatusCode();
        var cacheControl = response.Headers.CacheControl;
        Assert.True(cacheControl?.Private);
        Assert.Equal(TimeSpan.FromHours(1), cacheControl?.MaxAge);
    }

    // A show not streaming in Norway gets an empty list, not an error. One that hasn't aired has no
    // dates, overview, images or episodes, and what TMDB sends as "" or null is left out – a
    // network's country too, as Netflix's is "".
    [Fact]
    public async Task GetShow_NotAiredYet_LeavesOutWhatTmdbLacks()
    {
        factory.Tmdb.ResponseJson = """
            {
              "id": 300001, "name": "Untitled Severance Spin-off", "original_name": "Untitled Severance Spin-off",
              "overview": "", "poster_path": null, "backdrop_path": null, "type": "Scripted",
              "vote_average": 0.0, "vote_count": 0,
              "first_air_date": "", "genres": [], "number_of_seasons": 1, "number_of_episodes": 0,
              "last_air_date": "", "status": "Planned",
              "seasons": [{ "air_date": null, "episode_count": 0, "name": "Season 1", "season_number": 1 }],
              "last_episode_to_air": null, "next_episode_to_air": null,
              "networks": [{ "id": 213, "name": "Netflix", "origin_country": "" }],
              "watch/providers": {
                "results": { "SE": { "flatrate": [{ "provider_name": "SVT Play", "display_priority": 2 }] } }
              }
            }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var json = await client.GetStringAsync("/api/tmdb/shows/300001", TestContext.Current.CancellationToken);

        AssertJsonEquals("""
            {
              "tmdbId": 300001, "title": "Untitled Severance Spin-off", "type": "Scripted",
              "voteAverage": 0, "voteCount": 0, "genres": [], "numberOfSeasons": 1, "numberOfEpisodes": 0,
              "status": "Planned", "seasons": [{ "number": 1, "episodeCount": 0 }], "streamingServices": []
            }
            """, json);
    }

    // A service bought inside Amazon Prime Video is left out beside the service itself, even spelt
    // another way, so the card doesn't show Apple TV twice. One with no service of its own stays.
    [Fact]
    public async Task GetShow_LeavesOutAnAmazonChannelWhoseServiceIsListed()
    {
        factory.Tmdb.ResponseJson = """
            {
              "id": 95396, "first_air_date": "2022-02-17", "genres": [], "number_of_seasons": 2, "number_of_episodes": 19,
              "last_air_date": "2025-03-20", "status": "Returning Series",
              "watch/providers": {
                "results": {
                  "NO": {
                    "flatrate": [
                      { "provider_name": "Apple TV", "display_priority": 6 },
                      { "provider_name": "SkyShowtime", "display_priority": 20 },
                      { "provider_name": "Apple TV Amazon Channel", "display_priority": 40 },
                      { "provider_name": "Sky Showtime Amazon Channel", "display_priority": 60 },
                      { "provider_name": "MGM Plus Amazon Channel", "display_priority": 80 }
                    ]
                  }
                }
              }
            }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var json = await client.GetStringAsync("/api/tmdb/shows/95396", TestContext.Current.CancellationToken);

        var services = JsonNode.Parse(json)!["streamingServices"]!.ToJsonString();
        AssertJsonEquals("""
            [
              { "name": "Apple TV", "type": "subscription" },
              { "name": "SkyShowtime", "type": "subscription" },
              { "name": "MGM Plus Amazon Channel", "type": "subscription" }
            ]
            """, services);
    }

    // The show page will say the show wasn't found, rather than that something went wrong.
    [Fact]
    public async Task GetShow_ThatTmdbDoesntHave_Is404()
    {
        factory.Tmdb.StatusCode = HttpStatusCode.NotFound;
        factory.Tmdb.ResponseJson = """
            { "success": false, "status_code": 34, "status_message": "The resource you requested could not be found." }
            """;
        var client = await factory.CreateLoggedInClientAsync();

        var response = await client.GetAsync("/api/tmdb/shows/999999999", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    // The cache is shared: a show one user has seen comes from memory for the next, without asking
    // TMDB, and is the same as TMDB's answer.
    [Fact]
    public async Task GetShow_AskedByTwoUsers_AsksTmdbOnce()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        factory.Tmdb.ResponseJson = ShowJson;
        var client = await factory.CreateLoggedInClientAsync();
        var anotherUser = await factory.CreateLoggedInClientAsync();

        var fromTmdb = await client.GetStringAsync("/api/tmdb/shows/1396", cancellationToken);
        var fromTheCache = await anotherUser.GetStringAsync("/api/tmdb/shows/1396", cancellationToken);

        Assert.Single(factory.Tmdb.Requests);
        AssertJsonEquals(fromTmdb, fromTheCache);
    }

    // A failure is never kept, so the next ask goes to TMDB again rather than failing for 6 hours.
    [Fact]
    public async Task GetShow_AfterTmdbFailed_AsksTmdbAgain()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        factory.Tmdb.StatusCode = HttpStatusCode.InternalServerError;
        var client = await factory.CreateLoggedInClientAsync();

        // The test server hands the API's exception to the test, where a browser gets a 500.
        await Assert.ThrowsAsync<HttpRequestException>(() => client.GetAsync("/api/tmdb/shows/1396", cancellationToken));
        factory.Tmdb.StatusCode = HttpStatusCode.OK;
        factory.Tmdb.ResponseJson = ShowJson;
        var askedAgain = await client.GetAsync("/api/tmdb/shows/1396", cancellationToken);

        Assert.Equal(HttpStatusCode.OK, askedAgain.StatusCode);
    }

    // Over its limit TMDB answers 429. The API waits as long as TMDB's Retry-After says and asks
    // again, so the user gets the show instead of an error.
    [Fact]
    public async Task GetShow_WhenTmdbAnswers429_AsksAgain()
    {
        factory.Tmdb.ResponseJson = ShowJson;
        factory.Tmdb.NextResponses.Enqueue(new HttpResponseMessage(HttpStatusCode.TooManyRequests)
        {
            Headers = { RetryAfter = new RetryConditionHeaderValue(TimeSpan.FromSeconds(1)) },
        });
        var client = await factory.CreateLoggedInClientAsync();

        var response = await client.GetAsync("/api/tmdb/shows/1396", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    // DeepEquals ignores the order of the properties, but not of the items in a list.
    private static void AssertJsonEquals(string expected, string actual)
    {
        var expectedJson = JsonNode.Parse(expected);
        var actualJson = JsonNode.Parse(actual);
        Assert.True(JsonNode.DeepEquals(expectedJson, actualJson), $"Expected:\n{expectedJson}\nbut got:\n{actualJson}");
    }
}
