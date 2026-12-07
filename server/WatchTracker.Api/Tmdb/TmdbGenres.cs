namespace WatchTracker.Api.Tmdb;

// TMDB's 16 TV genres by id, named as TMDB names them in English. TMDB's search sends only the
// ids, and the list hasn't changed in years, so it is kept here rather than fetched.
public static class TmdbGenres
{
    private static readonly Dictionary<int, string> Names = new()
    {
        [10759] = "Action & Adventure",
        [16] = "Animation",
        [35] = "Comedy",
        [80] = "Crime",
        [99] = "Documentary",
        [18] = "Drama",
        [10751] = "Family",
        [10762] = "Kids",
        [9648] = "Mystery",
        [10763] = "News",
        [10764] = "Reality",
        [10765] = "Sci-Fi & Fantasy",
        [10766] = "Soap",
        [10767] = "Talk",
        [10768] = "War & Politics",
        [37] = "Western",
    };

    // In TMDB's order. An id TMDB adds later is left out until it is added here.
    public static List<string> NamesFor(IEnumerable<int> genreIds) =>
        genreIds
            .Where(Names.ContainsKey)
            .Select(id => Names[id])
            .ToList();
}
