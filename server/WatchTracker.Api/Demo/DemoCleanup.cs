using Microsoft.EntityFrameworkCore;
using WatchTracker.Api.Data;

namespace WatchTracker.Api.Demo;

// Deletes demo users (and their shows) past DemoExpiresAt when the app starts and then once an hour.
// A real user has no DemoExpiresAt and is never deleted.
public class DemoCleanup(IServiceScopeFactory scopeFactory, ILogger<DemoCleanup> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(1));
        do
        {
            // A failure is logged and tried again next hour. Thrown out of here, it would stop
            // the whole app.
            try
            {
                await DeleteExpiredAsync(stoppingToken);
            }
            catch (Exception exception) when (exception is not OperationCanceledException)
            {
                logger.LogError(exception, "The demo cleanup failed.");
            }
        }
        while (await timer.WaitForNextTickAsync(stoppingToken));
    }

    public async Task DeleteExpiredAsync(CancellationToken cancellationToken)
    {
        // A background service has no request, so it makes its own scope for the DbContext.
        using var scope = scopeFactory.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<WatchTrackerDbContext>();

        // The database deletes their shows too (ON DELETE CASCADE).
        var now = DateTimeOffset.UtcNow;
        var deleted = await db.Users
            .Where(user => user.DemoExpiresAt < now)
            .ExecuteDeleteAsync(cancellationToken);

        if (deleted > 0)
        {
            logger.LogInformation("Deleted {Count} expired demo users.", deleted);
        }
    }
}
