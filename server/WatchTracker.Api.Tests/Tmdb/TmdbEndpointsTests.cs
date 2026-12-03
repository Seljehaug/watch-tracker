using System.Net;
using System.Text.Json.Nodes;
using System.Web;

namespace WatchTracker.Api.Tests.Tmdb;

public class TmdbEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    // The app's TMDB token and its share of TMDB's rate limit are for logged-in users only.
    [Fact]
    public async Task SearchShows_WithoutALogin_Is401()
    {
        var response = await factory.CreateClient().GetAsync("/api/tmdb/shows?query=severance", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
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
                  "origin_country": ["US"], "poster_path": "/poster.jpg", "backdrop_path": "/backdrop.jpg",
                  "overview": "Mark leads a team of office workers…", "popularity": 50.1
                },
                {
                  "id": 300001, "name": "Untitled Severance Spin-off", "first_air_date": "",
                  "origin_country": [], "poster_path": null, "backdrop_path": null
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
                "originCountries": ["US"], "posterPath": "/poster.jpg", "backdropPath": "/backdrop.jpg"
              },
              { "tmdbId": 300001, "title": "Untitled Severance Spin-off", "originCountries": [] }
            ]
            """, json);
    }

    // DeepEquals ignores the order of the properties, but not of the items in a list.
    private static void AssertJsonEquals(string expected, string actual)
    {
        var expectedJson = JsonNode.Parse(expected);
        var actualJson = JsonNode.Parse(actual);
        Assert.True(JsonNode.DeepEquals(expectedJson, actualJson), $"Expected:\n{expectedJson}\nbut got:\n{actualJson}");
    }
}
