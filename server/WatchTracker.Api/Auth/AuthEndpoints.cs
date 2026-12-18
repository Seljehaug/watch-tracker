using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using WatchTracker.Api.Data;
using WatchTracker.Api.Demo;
using WatchTracker.Api.Users;

namespace WatchTracker.Api.Auth;

// Login, logout, the logged-in user and the demo. No registration: real users are
// created with the create-user command.
public static class AuthEndpoints
{
    // At most this many live demos at once. Until some expire, the demo answers 503.
    public const int MaxLiveDemos = 100;

    public static void MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        var auth = app.MapGroup("/api/auth");

        // Open to everyone. Every failure gets the same 401, so the answer never reveals whether
        // an account exists.
        auth.MapPost("/login", async Task<Results<Ok<UserModel>, UnauthorizedHttpResult>> (
            LoginPostModel login, UserManager<User> userManager, SignInManager<User> signInManager) =>
        {
            // A field missing from the JSON arrives as null.
            if (string.IsNullOrEmpty(login.Email) || string.IsNullOrEmpty(login.Password))
            {
                return TypedResults.Unauthorized();
            }

            var user = await userManager.FindByEmailAsync(login.Email);
            if (user is null)
            {
                return TypedResults.Unauthorized();
            }

            // isPersistent: keep the cookie when the browser closes.
            // lockoutOnFailure: count wrong passwords towards the lockout.
            var result = await signInManager.PasswordSignInAsync(user, login.Password, isPersistent: true, lockoutOnFailure: true);
            if (!result.Succeeded)
            {
                return TypedResults.Unauthorized();
            }

            return TypedResults.Ok(UserModel.MapFrom(user));
        }).AllowAnonymous();

        // Open to everyone: a new demo user for this visitor alone, with the demo shows, logged in
        // until the account is deleted 7 days from now.
        auth.MapPost("/demo", async Task<Results<Ok<UserModel>, StatusCodeHttpResult>> (
            UserManager<User> userManager, SignInManager<User> signInManager, WatchTrackerDbContext db,
            ILoggerFactory loggerFactory, CancellationToken cancellationToken) =>
        {
            var now = Timestamps.Now();

            if (await db.Users.CountAsync(user => user.DemoExpiresAt > now, cancellationToken) >= MaxLiveDemos)
            {
                return TypedResults.StatusCode(StatusCodes.Status503ServiceUnavailable);
            }

            // An address that can't exist, as Identity requires a unique email.
            var email = $"demo-{Guid.NewGuid():N}@demo.invalid";
            var user = new User { UserName = email, Email = email, DemoExpiresAt = now.AddDays(7) };

            // No password, so the login endpoint never lets anyone in as this user.
            var result = await userManager.CreateAsync(user);
            if (!result.Succeeded)
            {
                throw new InvalidOperationException(
                    "The demo user could not be created: " + string.Join(" ", result.Errors.Select(error => error.Description)));
            }

            db.Shows.AddRange(DemoShows.For(user.Id, now));
            await db.SaveChangesAsync(cancellationToken);

            // The cookie ends when the account does, and is never renewed past it.
            await signInManager.SignInAsync(user, new AuthenticationProperties
            {
                IsPersistent = true,
                ExpiresUtc = user.DemoExpiresAt,
                AllowRefresh = false,
            });

            loggerFactory.CreateLogger(typeof(AuthEndpoints)).LogInformation("Created a demo user.");
            return TypedResults.Ok(UserModel.MapFrom(user));
        }).AllowAnonymous().RequireRateLimiting("demo");

        // Deletes the cookie in this browser. A copy of the cookie keeps working until it
        // expires or the password is changed.
        auth.MapPost("/logout", async Task<NoContent> (SignInManager<User> signInManager) =>
        {
            await signInManager.SignOutAsync();
            return TypedResults.NoContent();
        });

        // The logged-in user. Angular asks at start-up, to know whether to show the login page.
        auth.MapGet("/user", async Task<Results<Ok<UserModel>, UnauthorizedHttpResult>> (
            ClaimsPrincipal principal, UserManager<User> userManager) =>
        {
            // Null if the user has been deleted since logging in.
            var user = await userManager.GetUserAsync(principal);
            if (user is null)
            {
                return TypedResults.Unauthorized();
            }

            return TypedResults.Ok(UserModel.MapFrom(user));
        });
    }
}
