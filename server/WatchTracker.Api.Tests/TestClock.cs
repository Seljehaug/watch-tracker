namespace WatchTracker.Api.Tests;

// A clock a test moves by hand, for what reads the time through TimeProvider – the login cookie.
// Starts at the real time.
public class TestClock : TimeProvider
{
    public DateTimeOffset Now { get; set; } = DateTimeOffset.UtcNow;

    public override DateTimeOffset GetUtcNow() => Now;
}
