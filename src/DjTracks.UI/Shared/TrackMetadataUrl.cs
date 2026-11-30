using DjTracks.Domain;
using Microsoft.AspNetCore.WebUtilities;

namespace DjTracks.UI.Shared;

public static class TrackMetadataUrl
{
    public static string Create(string library, TrackFile file, string? session = null, string? category = null) =>
        QueryHelpers.AddQueryString("api/library/metadata", new Dictionary<string, string?>
        {
            ["library"] = library, ["fileName"] = file.FileName,
            ["year"] = file.Year, ["style"] = file.Style,
            ["session"] = session, ["category"] = category
        });
}
