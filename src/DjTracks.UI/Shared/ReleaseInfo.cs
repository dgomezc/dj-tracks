using System.Text.Json;

namespace DjTracks.UI.Shared;

public sealed record ReleaseInfo(string Version, string? Revision, int? Pr, string Resumen)
{
    public static ReleaseInfo Load()
    {
        var path = Environment.GetEnvironmentVariable("DJTRACKS_RELEASE_INFO");
        if (string.IsNullOrEmpty(path))
            return new("Desarrollo", null, null, "Compilación local sin metadatos de publicación.");

        using var stream = File.OpenRead(path);
        var info = JsonSerializer.Deserialize<ReleaseInfo>(stream,
            new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        if (info is null || string.IsNullOrWhiteSpace(info.Version) || string.IsNullOrWhiteSpace(info.Resumen))
            throw new InvalidDataException("Los metadatos de publicación no son válidos.");
        return info;
    }
}
