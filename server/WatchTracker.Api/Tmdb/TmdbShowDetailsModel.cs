using System.ComponentModel;

namespace WatchTracker.Api.Tmdb;

// Immutable: the cache keeps this object and gives every user the same one. Otherwise it keeps
// each show as JSON, at more than ten times the memory, and makes a new object for each ask.
[ImmutableObject(true)]
public sealed record TmdbShowDetailsModel(
    int TmdbId,
    string Title,
    string? OriginalTitle,
    string? Overview,
    string? PosterPath,
    string? BackdropPath,
    string Type,
    double VoteAverage,
    int VoteCount,
    string? FirstAirDate,
    IReadOnlyList<string> Genres,
    int NumberOfSeasons,
    int NumberOfEpisodes,
    string? LastAirDate,
    string Status,
    IReadOnlyList<TmdbSeasonModel> Seasons,
    TmdbEpisodeModel? LastEpisodeToAir,
    TmdbEpisodeModel? NextEpisodeToAir,
    string? NetworkCountry,
    IReadOnlyList<StreamingService> StreamingServices)
{
    public static TmdbShowDetailsModel MapFrom(TmdbShowDetails details)
    {
        // Norway's services in TMDB's order for Norway, never rent or buy. The cheapest
        // list comes first, so a service in two lists keeps the cheaper type.
        var norway = details.WatchProviders.Results.GetValueOrDefault("NO");
        var services = WithType(norway?.Free, "free")
            .Concat(WithType(norway?.Ads, "ads"))
            .Concat(WithType(norway?.Flatrate, "subscription"))
            .OrderBy(service => service.Provider.DisplayPriority)
            .DistinctBy(service => service.Provider.ProviderName)
            .Select(service => new StreamingService(service.Provider.ProviderName, service.Type, service.Provider.LogoPath))
            .ToList();

        return new(
            TmdbId: details.Id,
            Title: details.Name,
            OriginalTitle: details.OriginalName == details.Name ? null : details.OriginalName,
            Overview: string.IsNullOrEmpty(details.Overview) ? null : details.Overview,
            PosterPath: details.PosterPath,
            BackdropPath: details.BackdropPath,
            Type: details.Type,
            VoteAverage: details.VoteAverage,
            VoteCount: details.VoteCount,
            FirstAirDate: TmdbDates.OrNull(details.FirstAirDate),
            Genres: TmdbGenres.NamesFor(details.Genres.Select(genre => genre.Id)),
            NumberOfSeasons: details.NumberOfSeasons,
            NumberOfEpisodes: details.NumberOfEpisodes,
            LastAirDate: TmdbDates.OrNull(details.LastAirDate),
            Status: details.Status,
            // Season 0 holds the specials, which the app leaves out. A season's episode count
            // includes the episodes TMDB knows of that haven't aired yet.
            Seasons: (details.Seasons ?? [])
                .Where(season => season.SeasonNumber > 0)
                .Select(season => new TmdbSeasonModel(season.SeasonNumber, season.EpisodeCount, TmdbDates.OrNull(season.AirDate)))
                .ToList(),
            LastEpisodeToAir: TmdbEpisodeModel.MapFrom(details.LastEpisodeToAir),
            NextEpisodeToAir: TmdbEpisodeModel.MapFrom(details.NextEpisodeToAir),
            // The country code of the show's first channel, whose schedule TMDB's air dates follow;
            // null when the channel is the same everywhere, as Netflix.
            NetworkCountry: details.Networks?.FirstOrDefault()?.OriginCountry is { Length: > 0 } country ? country : null,
            StreamingServices: WithoutAmazonDuplicates(services)
        );
    }

    // The services in one of TMDB's lists, each with the type that list stands for.
    private static IEnumerable<(TmdbProvider Provider, string Type)> WithType(List<TmdbProvider>? providers, string type) =>
        (providers ?? []).Select(provider => (provider, type));

    private const string AmazonChannel = " Amazon Channel";

    // A service bought inside Amazon Prime Video ("Apple TV Amazon Channel") has the service's own
    // shows, so it is left out when the service is listed too.
    private static List<StreamingService> WithoutAmazonDuplicates(List<StreamingService> services)
    {
        var names = services.Select(service => Comparable(service.Name)).ToHashSet();
        return services
            .Where(service => !(service.Name.EndsWith(AmazonChannel)
                && names.Contains(Comparable(service.Name[..^AmazonChannel.Length]))))
            .ToList();
    }

    // TMDB spells some services two ways: "SkyShowtime" and "Sky Showtime Amazon Channel".
    private static string Comparable(string name) => name.Replace(" ", "").ToLowerInvariant();
}

// Type is "subscription", "free" or "ads" (free with ads). LogoPath is TMDB's image of the service.
public record StreamingService(string Name, string Type, string? LogoPath);

public record TmdbSeasonModel(int Number, int EpisodeCount, string? AirDate);

// An episode that has aired or airs next, numbered as the show's lastWatched is.
public record TmdbEpisodeModel(int Season, int Episode, string? AirDate)
{
    public static TmdbEpisodeModel? MapFrom(TmdbEpisode? episode) =>
        episode is null
            ? null
            : new TmdbEpisodeModel(episode.SeasonNumber, episode.EpisodeNumber, TmdbDates.OrNull(episode.AirDate));
}
