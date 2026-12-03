namespace WatchTracker.Api.Tmdb;

public record TmdbShowModel(
    int TmdbId,
    string Title,
    string? FirstAirDate,
    List<string> OriginCountries,
    string? PosterPath,
    string? BackdropPath)
{
    public static TmdbShowModel MapFrom(TmdbSearchResult result) => new(
        TmdbId: result.Id,
        Title: result.Name,
        // TMDB sends "" when it has no date.
        FirstAirDate: string.IsNullOrEmpty(result.FirstAirDate)
            ? null
            : result.FirstAirDate,
        OriginCountries: result.OriginCountry,
        PosterPath: result.PosterPath,
        BackdropPath: result.BackdropPath
    );

    public static IReadOnlyCollection<TmdbShowModel> MapListFrom(IEnumerable<TmdbSearchResult> results)
    {
        return results.Select(MapFrom).ToList().AsReadOnly();
    }
}
