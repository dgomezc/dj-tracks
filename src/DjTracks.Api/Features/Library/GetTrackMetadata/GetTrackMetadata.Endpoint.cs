using DjTracks.Api.Shared;

namespace DjTracks.Api.Features.Library.GetTrackMetadata;

public sealed record GetTrackMetadataRequest(string Library, string FileName,
    string? Year, string? Style, string? Session, string? Category);

public static class GetTrackMetadataEndpoint
{
    public static void MapGetTrackMetadata(this RouteGroupBuilder api) =>
        api.MapGet("library/metadata", Handle).WithTags("Library");

    private static IResult Handle([AsParameters] GetTrackMetadataRequest request,
        GetTrackMetadataHandler handler, CancellationToken ct) =>
        handler.Handle(request, ct).ToHttpResult();
}
