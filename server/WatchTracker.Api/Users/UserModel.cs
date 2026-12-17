namespace WatchTracker.Api.Users;

// The logged-in user as the API returns it. DemoExpiresAt is null for real users, and so left
// out of the JSON (see Program.cs).
public record UserModel(string Email, DateTimeOffset? DemoExpiresAt)
{
    // Never null: Program.cs requires every user to have an email (RequireUniqueEmail).
    public static UserModel MapFrom(User user) => new(user.Email!, user.DemoExpiresAt);
}
