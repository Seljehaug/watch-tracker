using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.Extensions.Caching.Hybrid;

namespace WatchTracker.Api.Tmdb;

// TMDB's data, through the API, so TMDB's token never reaches the browser
public static class TmdbEndpoints
{
    public static void MapTmdbEndpoints(this IEndpointRouteBuilder app)
    {
        var tmdb = app.MapGroup("/api/tmdb").RequireRateLimiting("tmdb");

        // The search page's results. If TMDB fails or doesn't answer, this is a 500.
        tmdb.MapGet("/shows", async (string query, TmdbClient tmdbClient, CancellationToken cancellationToken) =>
        {
            var results = await tmdbClient.SearchShowsAsync(query, cancellationToken);
            return TmdbShowModel.MapListFrom(results);
        });

        tmdb.MapGet("/shows/{tmdbId:int}", async Task<Results<Ok<TmdbShowDetailsModel>, NotFound>> (
            int tmdbId, TmdbClient tmdbClient, HybridCache cache, HttpResponse response, CancellationToken cancellationToken) =>
        {
            // From the cache, shared by every user; TMDB is only asked when the show isn't there.
            // A show TMDB doesn't have is kept too, as null. A failure is never kept.
            var showDetailsModel = await cache.GetOrCreateAsync(
                $"tmdb-show-{tmdbId}",
                async cancel =>
                {
                    var details = await tmdbClient.GetShowAsync(tmdbId, cancel);
                    return details is null ? null : TmdbShowDetailsModel.MapFrom(details);
                },
                cancellationToken: cancellationToken
            );

            if (showDetailsModel is null)
            {
                return TypedResults.NotFound();
            }

            // The browser reuses the answer for an hour instead of asking again.
            response.Headers.CacheControl = "private, max-age=3600";
            return TypedResults.Ok(showDetailsModel);
        });
    }
}
