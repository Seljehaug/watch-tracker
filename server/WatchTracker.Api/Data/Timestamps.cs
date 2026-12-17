namespace WatchTracker.Api.Data;

public static class Timestamps
{
    // The time now, rounded down to whole microseconds. Postgres keeps no more than that, but .NET
    // on Linux has one more digit, so an endpoint could otherwise return a time that differs a
    // little from the one it saved.
    public static DateTimeOffset Now()
    {
        var now = DateTimeOffset.UtcNow;
        return now.AddTicks(-(now.Ticks % TimeSpan.TicksPerMicrosecond));
    }
}
