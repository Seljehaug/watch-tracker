using WatchTracker.Api.Shows;

namespace WatchTracker.Api.Demo;

// The shows a new demo user starts with. TMDB's ids and image paths are copied from themoviedb.org;
// a poster TMDB drops later shows the initials.
public static class DemoShows
{
    // daysAgo sets UpdatedAt, which orders Watching and Library: newest first.
    public static List<Show> For(string userId, DateTimeOffset now)
    {
        Show NewShow(string title, string status, string? service, int? season, int? episode, int daysAgo,
            int tmdbId, string posterPath, string backdropPath) => new()
        {
            UserId = userId,
            Title = title,
            Status = status,
            Service = service,
            LastWatchedSeason = season,
            LastWatchedEpisode = episode,
            TmdbId = tmdbId,
            PosterPath = posterPath,
            BackdropPath = backdropPath,
            AddedAt = now.AddDays(-daysAgo - 30),
            UpdatedAt = now.AddDays(-daysAgo),
        };

        return
        [
            NewShow("Severance", ShowStatuses.Watching, "apple-tv-plus", 2, 5, daysAgo: 1,
                95396, "/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg", "/ixgFmf1X59PUZam2qbAfskx2gQr.jpg"),
            NewShow("The Expanse", ShowStatuses.Watching, "prime-video", 4, 3, daysAgo: 2,
                63639, "/8djpxDeWpINnGhjpFXQjnBe6zbx.jpg", "/7yKtaRij2giAj0s09F6gmB8XIje.jpg"),
            NewShow("Vikingane", ShowStatuses.Watching, "nrk-tv", 2, 4, daysAgo: 4,
                68126, "/xCt02AL7i395Nwfq8jbq1C54mvX.jpg", "/8e6PUAtnbbmE6LiJsQIuzJ625du.jpg"),
            NewShow("Slow Horses", ShowStatuses.Watching, "apple-tv-plus", 4, 1, daysAgo: 6,
                95480, "/AdYr4DjOgXvDUMwu6vEhZy1Rnxk.jpg", "/gPQppUnLx9vqPDLz3WwZ2HJsNbt.jpg"),
            NewShow("The Last of Us", ShowStatuses.Watching, "hbo-max", null, null, daysAgo: 9,
                100088, "/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg", "/lY2DhbA7Hy44fAKddr06UrXWWaQ.jpg"),
            NewShow("Reacher", ShowStatuses.Watching, "prime-video", 2, 3, daysAgo: 14,
                108978, "/f1VCQIG2iCyOookdgOzwtUpwWC0.jpg", "/pF0qkRsrHkdYadPWY9AMeFZfcwk.jpg"),
            NewShow("Better Call Saul", ShowStatuses.WantToWatch, "netflix", null, null, daysAgo: 3,
                60059, "/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg", "/rfxryDIv8huejujg4JueDJx8zCz.jpg"),
            NewShow("Dark", ShowStatuses.WantToWatch, "netflix", null, null, daysAgo: 10,
                70523, "/wiiyc3m6HKaQhFBYeuM7ySCNQsG.jpg", "/3jDXL4Xvj3AzDOF6UH1xeyHW8MH.jpg"),
            NewShow("Succession", ShowStatuses.WantToWatch, "hbo-max", null, null, daysAgo: 20,
                76331, "/z0XiwdrCQ9yVIr4O0pxzaAYRxdW.jpg", "/d87JXX3DLkRJMfm5StCmmnmhHuX.jpg"),
            NewShow("Breaking Bad", ShowStatuses.Finished, "netflix", 5, 16, daysAgo: 25,
                1396, "/anFx9aTOOYqgS3v7x3R84Kz67ly.jpg", "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg"),
            NewShow("Chernobyl", ShowStatuses.Finished, "hbo-max", 1, 5, daysAgo: 40,
                87108, "/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg", "/900tHlUYUkp7Ol04XFSoAaEIXcT.jpg"),
            NewShow("Andor", ShowStatuses.Finished, "disney-plus", 2, 12, daysAgo: 55,
                83867, "/khZqmwHQicTYoS7Flreb9EddFZC.jpg", "/ajztm40qDPqMONaSJhQ2PaNe2Xd.jpg"),
            NewShow("Kampen om tungtvannet", ShowStatuses.Finished, "nrk-tv", 1, 6, daysAgo: 80,
                61836, "/dawk3arN8G6JaOsCvA2aiBCaNao.jpg", "/3WILnmLKifjv6OHHw0Hzplnrrgd.jpg"),
            NewShow("Lost", ShowStatuses.Finished, "disney-plus", 6, 17, daysAgo: 120,
                4607, "/og6S0aTZU6YUJAbqxeKjCa3kY1E.jpg", "/yUOFocKDW7MCC5isx4FK8A68QFp.jpg"),
            NewShow("Silo", ShowStatuses.Dropped, "apple-tv-plus", 1, 3, daysAgo: 70,
                125988, "/r2QXomqKjkKHVtYGGtkf2l2Y7go.jpg", "/lfxJ4XNXClsJTKhweJtV4644lya.jpg"),
        ];
    }
}
