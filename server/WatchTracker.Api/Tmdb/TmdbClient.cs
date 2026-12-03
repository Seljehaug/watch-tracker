using System.Text.Json;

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
}

// The parts of TMDB's answer the app uses; the rest of its fields are skipped.
public record TmdbSearchPage(List<TmdbSearchResult> Results);

public record TmdbSearchResult(
    int Id,
    string Name,
    string? FirstAirDate,
    List<string> OriginCountry,
    string? PosterPath,
    string? BackdropPath);
