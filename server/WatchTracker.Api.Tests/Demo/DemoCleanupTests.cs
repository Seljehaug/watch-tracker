using System.Net.Http.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging.Abstractions;
using WatchTracker.Api.Data;
using WatchTracker.Api.Demo;
using WatchTracker.Api.Users;

namespace WatchTracker.Api.Tests.Demo;

public class DemoCleanupTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    // The cleanup deletes users with one query, so a wrong condition could delete real users.
    [Fact]
    public async Task Cleanup_DeletesExpiredDemosWithTheirShows_AndNoOneElse()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var expired = await CreateDemoAsync();
        var live = await CreateDemoAsync();
        var realUser = await factory.CreateUserAsync();
        using (var scope = factory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<WatchTrackerDbContext>();
            await db.Users
                .Where(user => user.Id == expired)
                .ExecuteUpdateAsync(
                    setters => setters.SetProperty(user => user.DemoExpiresAt, DateTimeOffset.UtcNow.AddMinutes(-1)),
                    cancellationToken);
        }

        // One round, as the app runs it at start and then every hour.
        await new DemoCleanup(factory.Services.GetRequiredService<IServiceScopeFactory>(), NullLogger<DemoCleanup>.Instance)
            .DeleteExpiredAsync(cancellationToken);

        using (var scope = factory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<WatchTrackerDbContext>();
            var userIds = await db.Users.Select(user => user.Id).ToListAsync(cancellationToken);
            Assert.DoesNotContain(expired, userIds);
            Assert.False(await db.Shows.AnyAsync(show => show.UserId == expired, cancellationToken));
            Assert.Contains(live, userIds);
            Assert.Equal(15, await db.Shows.CountAsync(show => show.UserId == live, cancellationToken));
            Assert.Contains(realUser.Id, userIds);
        }
    }

    // A demo made through the endpoint, as a visitor makes one. Returns its user id.
    private async Task<string> CreateDemoAsync()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var response = await factory.CreateClient().PostAsync("/api/auth/demo", null, cancellationToken);
        var demo = await response.Content.ReadFromJsonAsync<UserModel>(cancellationToken);

        using var scope = factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<WatchTrackerDbContext>();
        return await db.Users.Where(user => user.Email == demo!.Email).Select(user => user.Id).SingleAsync(cancellationToken);
    }
}
