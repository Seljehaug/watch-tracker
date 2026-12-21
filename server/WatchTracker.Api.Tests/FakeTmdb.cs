using System.Net;
using System.Text;

namespace WatchTracker.Api.Tests;

// Stands in for TMDB's API, so the tests never call the real one. Answers with NextResponses first,
// then with StatusCode and ResponseJson, and keeps the requests it was sent.
public class FakeTmdb : HttpMessageHandler
{
    public HttpStatusCode StatusCode { get; set; } = HttpStatusCode.OK;

    public string ResponseJson { get; set; } = """{ "results": [] }""";

    // Answers sent once each, in order, before the usual one – a 429, say.
    public Queue<HttpResponseMessage> NextResponses { get; } = new();

    public List<HttpRequestMessage> Requests { get; } = [];

    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
    {
        Requests.Add(request);
        if (NextResponses.TryDequeue(out var next))
        {
            return Task.FromResult(next);
        }

        return Task.FromResult(new HttpResponseMessage(StatusCode)
        {
            Content = new StringContent(ResponseJson, Encoding.UTF8, "application/json"),
        });
    }
}
