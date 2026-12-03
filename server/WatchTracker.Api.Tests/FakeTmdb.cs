using System.Net;
using System.Text;

namespace WatchTracker.Api.Tests;

// Stands in for TMDB's API, so the tests never call the real one. Answers every request with
// StatusCode and ResponseJson and keeps the requests it was sent.
public class FakeTmdb : HttpMessageHandler
{
    public HttpStatusCode StatusCode { get; set; } = HttpStatusCode.OK;

    public string ResponseJson { get; set; } = """{ "results": [] }""";

    public List<HttpRequestMessage> Requests { get; } = [];

    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
    {
        Requests.Add(request);
        return Task.FromResult(new HttpResponseMessage(StatusCode)
        {
            Content = new StringContent(ResponseJson, Encoding.UTF8, "application/json"),
        });
    }
}
