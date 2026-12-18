using System.Net;
using System.Text.Json.Nodes;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using WatchTracker.Api.Shows;

namespace WatchTracker.Api.Tests.Auth;

// POST /api/auth/demo: a demo user for one visitor, deleted after 7 days.
public class DemoTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task Demo_LogsInANewUserWithTheDemoShows()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        // Another demo first, so the shows can't pass by being the first user's.
        await factory.CreateClient().PostAsync("/api/auth/demo", null, cancellationToken);
        var client = factory.CreateClient();

        var demo = await client.PostAsync("/api/auth/demo", null, cancellationToken);

        Assert.Equal(HttpStatusCode.OK, demo.StatusCode);
        var user = JsonNode.Parse(await demo.Content.ReadAsStringAsync(cancellationToken))!;
        Assert.EndsWith("@demo.invalid", user["email"]!.GetValue<string>());
        var inSevenDays = DateTimeOffset.UtcNow.AddDays(7);
        Assert.InRange(user["demoExpiresAt"]!.GetValue<DateTimeOffset>(), inSevenDays.AddMinutes(-1), inSevenDays);

        // The client is logged in as the new user, who has the shows, with every status.
        var shows = JsonNode.Parse(await client.GetStringAsync("/api/shows", cancellationToken))!.AsArray();
        Assert.Equal(15, shows.Count);
        Assert.All(
            [ShowStatuses.Watching, ShowStatuses.WantToWatch, ShowStatuses.Finished, ShowStatuses.Dropped],
            status => Assert.Contains(shows, show => show!["status"]!.GetValue<string>() == status));
    }

    // Neither sliding expiration nor Identity's check of the user may stretch the cookie past the
    // account, or a deleted demo's cookie would still log in.
    [Fact]
    public async Task ADemoCookie_EndsWithTheDemo_EvenInUse()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var clock = new TestClock();
        await using var app = factory.WithWebHostBuilder(builder =>
            builder.ConfigureTestServices(services => services.AddSingleton<TimeProvider>(clock)));
        var client = app.CreateClient();
        await client.PostAsync("/api/auth/demo", null, cancellationToken);

        // Past half the cookie's time, when sliding expiration renews it, and past Identity's
        // 30 minutes.
        clock.Now = clock.Now.AddDays(4);
        var inUse = await client.GetAsync("/api/auth/user", cancellationToken);
        Assert.Equal(HttpStatusCode.OK, inUse.StatusCode);

        clock.Now = clock.Now.AddDays(3).AddMinutes(1);
        var expired = await client.GetAsync("/api/auth/user", cancellationToken);

        Assert.Equal(HttpStatusCode.Unauthorized, expired.StatusCode);
    }

    // Fly's header names the address. Another address is not held back by the first one's limit.
    [Fact]
    public async Task Demo_FromOneAddress_IsLimitedToFiveAnHour()
    {
        for (var demo = 1; demo <= 5; demo++)
        {
            Assert.Equal(HttpStatusCode.OK, (await PostDemoAsync(clientIp: "203.0.113.1")).StatusCode);
        }

        var sixth = await PostDemoAsync(clientIp: "203.0.113.1");
        var fromAnotherAddress = await PostDemoAsync(clientIp: "203.0.113.2");

        Assert.Equal(HttpStatusCode.TooManyRequests, sixth.StatusCode);
        Assert.Equal(HttpStatusCode.OK, fromAnotherAddress.StatusCode);
    }

    private async Task<HttpResponseMessage> PostDemoAsync(string clientIp)
    {
        using var request = new HttpRequestMessage(HttpMethod.Post, "/api/auth/demo");
        request.Headers.Add("Fly-Client-IP", clientIp);
        return await factory.CreateClient().SendAsync(request, TestContext.Current.CancellationToken);
    }
}
