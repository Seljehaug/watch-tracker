using System.Net;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace WatchTracker.Api.Tmdb;

// Calls TMDB's API (https://developer.themoviedb.org). Its address and token are set in Program.cs.
public class TmdbClient(HttpClient http)
{
    // TMDB's JSON is snake_case: first_air_date, poster_path.
    private static readonly JsonSerializerOptions JsonOptions = new JsonSerializerOptions()
    {
        PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower
    };

    // TMDB answers in pages of at most 20 shows, the best match first. This is the first page.
    public async Task<List<TmdbSearchResult>> SearchShowsAsync(string query, CancellationToken cancellationToken)
    {
        var page = await http.GetFromJsonAsync<TmdbSearchPage>(
            $"search/tv?query={Uri.EscapeDataString(query)}&language=en-US",
            JsonOptions,
            cancellationToken
        );

        return page?.Results ?? [];
    }

    // One show with its streaming services, in one call. null when TMDB has no show with that id.
    public async Task<TmdbShowDetails?> GetShowAsync(int tmdbId, CancellationToken cancellationToken)
    {
        using var response = await http.GetAsync(
            $"tv/{tmdbId}?append_to_response=watch/providers&language=en-US",
            cancellationToken
        );

        if (response.StatusCode == HttpStatusCode.NotFound)
        {
            return null;
        }

        response.EnsureSuccessStatusCode();

        return await response.Content.ReadFromJsonAsync<TmdbShowDetails>(JsonOptions, cancellationToken);
    }
}

// The parts of TMDB's answer the app uses; the rest of its fields are skipped.
public record TmdbSearchPage(List<TmdbSearchResult> Results);

public record TmdbSearchResult(
    int Id,
    string Name,
    string? FirstAirDate,
    List<string> OriginCountry,
    List<int> GenreIds,
    string? PosterPath,
    string? BackdropPath
);

public record TmdbShowDetails(
    int Id,
    string Name,
    string OriginalName,
    string? Overview,
    string? PosterPath,
    string? BackdropPath,
    string Type,
    double VoteAverage,
    int VoteCount,
    string? FirstAirDate,
    List<TmdbGenre> Genres,
    int NumberOfSeasons,
    int NumberOfEpisodes,
    string Status,
    string? LastAirDate,
    List<TmdbSeason>? Seasons,
    TmdbEpisode? LastEpisodeToAir,
    TmdbEpisode? NextEpisodeToAir,
    List<TmdbNetwork>? Networks,
    [property: JsonPropertyName("watch/providers")] TmdbWatchProviders WatchProviders
);

public record TmdbSeason(int SeasonNumber, int EpisodeCount, string? AirDate);

public record TmdbEpisode(int SeasonNumber, int EpisodeNumber, string? AirDate);

// A channel or streaming service the show is on, TMDB's "network". OriginCountry is its country
// code ("US"), or "" when it is the same everywhere, as Netflix.
public record TmdbNetwork(string? OriginCountry);

// TMDB sends each genre's name too, but the app names them from its own list, as in the search.
public record TmdbGenre(int Id);

// The streaming services per country code: "NO", "SE" etc.
public record TmdbWatchProviders(Dictionary<string, TmdbCountryProviders> Results);

public record TmdbCountryProviders(
    List<TmdbProvider>? Flatrate,
    List<TmdbProvider>? Free,
    List<TmdbProvider>? Ads
);

public record TmdbProvider(string ProviderName, int DisplayPriority, string? LogoPath);
