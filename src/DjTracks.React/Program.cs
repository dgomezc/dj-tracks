using DjTracks.UI.Shared;
using Yarp.ReverseProxy.Configuration;

var builder = WebApplication.CreateBuilder(new WebApplicationOptions { Args = args, WebRootPath = "ClientApp/dist" });
builder.Logging.AddFilter("Microsoft.AspNetCore.Hosting.Diagnostics", LogLevel.Warning);
builder.Logging.AddFilter("Yarp.ReverseProxy", LogLevel.Warning);

var apiAddress = builder.Configuration["ApiBaseUrl"]
    ?? throw new InvalidOperationException("ApiBaseUrl debe apuntar al servidor de la API.");
builder.Services.AddHttpClient("Api", client => client.BaseAddress = new Uri(apiAddress));
builder.Services.AddReverseProxy().LoadFromMemory(
    [
        new RouteConfig { RouteId = "api", ClusterId = "api", Match = new RouteMatch { Path = "/api/{**path}" } },
        new RouteConfig { RouteId = "subsonic", ClusterId = "api",
            Match = new RouteMatch { Path = "/rest/{**path}", Methods = ["GET"] } }
    ],
    [new ClusterConfig { ClusterId = "api", Destinations = new Dictionary<string, DestinationConfig>
        { ["api"] = new() { Address = apiAddress } } }]);
builder.Services.AddProblemDetails();
builder.Services.AddSingleton(ReleaseInfo.Load());

var app = builder.Build();
app.UseExceptionHandler();
app.MapGet("/release-info", (ReleaseInfo info) => Results.Ok(info));
app.MapArtworkEndpoint();
app.MapReverseProxy();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapFallbackToFile("index.html");
app.Run();
