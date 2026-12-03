namespace WatchTracker.Api.Tmdb;

// TMDB's data, through the API, so TMDB's token never reaches the browser
public static class TmdbEndpoints
{
    public static void MapTmdbEndpoints(this IEndpointRouteBuilder app)
    {
        var tmdb = app.MapGroup("/api/tmdb");

        // The search page's results. If TMDB fails or doesn't answer, this is a 500.
        tmdb.MapGet("/shows", async (string query, TmdbClient tmdbClient, CancellationToken cancellationToken) =>
        {
            var results = await tmdbClient.SearchShowsAsync(query, cancellationToken);
            return TmdbShowModel.MapListFrom(results);
        });
    }
}
