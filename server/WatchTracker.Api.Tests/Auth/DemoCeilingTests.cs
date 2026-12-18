using System.Net;
using Microsoft.Extensions.DependencyInjection;
using WatchTracker.Api.Auth;
using WatchTracker.Api.Data;
using WatchTracker.Api.Users;

namespace WatchTracker.Api.Tests.Auth;

// A class of its own, as it fills the database with live demos.
public class DemoCeilingTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    // Only live demos count: an expired demo and a real user don't.
    [Fact]
    public async Task Demo_AtTheCeilingOfLiveDemos_Is503()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        await factory.CreateUserAsync();
        using (var scope = factory.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<WatchTrackerDbContext>();
            var now = DateTimeOffset.UtcNow;
            db.Users.AddRange(Enumerable.Range(1, AuthEndpoints.MaxLiveDemos - 1).Select(_ => NewDemo(now.AddDays(1))));
            db.Users.Add(NewDemo(now.AddMinutes(-1)));
            await db.SaveChangesAsync(cancellationToken);
        }
        var client = factory.CreateClient();

        var last = await client.PostAsync("/api/auth/demo", null, cancellationToken);
        var overTheCeiling = await client.PostAsync("/api/auth/demo", null, cancellationToken);

        Assert.Equal(HttpStatusCode.OK, last.StatusCode);
        Assert.Equal(HttpStatusCode.ServiceUnavailable, overTheCeiling.StatusCode);
    }

    private static User NewDemo(DateTimeOffset expiresAt)
    {
        var email = $"demo-{Guid.NewGuid():N}@demo.invalid";
        return new User { UserName = email, Email = email, DemoExpiresAt = expiresAt };
    }
}
