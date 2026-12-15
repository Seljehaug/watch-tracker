namespace WatchTracker.Api.Tmdb;

public static class TmdbDates
{
    // TMDB sends "" for a date it doesn't have; the API leaves it out instead.
    public static string? OrNull(string? date) => string.IsNullOrEmpty(date) ? null : date;
}
