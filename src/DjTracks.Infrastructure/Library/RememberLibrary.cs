using DjTracks.Domain;
using FluentResults;

namespace DjTracks.Infrastructure.Library;

public sealed class RememberLibrary
{
    public Result<PlaylistTrackReference[]> IndexReferences(string root, CancellationToken ct)
    {
        List<PlaylistTrackReference> references = [];
        foreach (var category in new[] { "Cortas", "Largas" })
        {
            ct.ThrowIfCancellationRequested();
            var directory = ResolveCategory(root, category);
            if (directory.IsFailed)
                return directory.ToResult();
            foreach (var file in TrackLibrary.AudioFiles(directory.Value))
            {
                ct.ThrowIfCancellationRequested();
                var reference = new PlaylistTrackReference("Remember", file.Name, Category: category);
                if (reference.IsValid())
                    references.Add(reference);
            }
        }
        return references.ToArray();
    }

    public Result<RememberListing> Browse(string root, string category, CancellationToken ct,
        bool includeMetadata = true)
    {
        var directory = ResolveCategory(root, category);
        if (directory.IsFailed)
            return directory.ToResult();

        return new RememberListing(category, TrackLibrary.ReadTracks(directory.Value, ct, includeMetadata)
            .Select(file => file with { Year = null, Style = null }).ToArray());
    }

    public Result<FileInfo> ResolveAudioFile(string root, string category, string fileName,
        CancellationToken ct)
    {
        var directory = ResolveCategory(root, category);
        return directory.IsFailed
            ? directory.ToResult()
            : TrackLibrary.ResolveAudioFile(directory.Value, fileName, ct);
    }

    public Result<FileStream> OpenAudio(string root, string category, string fileName, CancellationToken ct)
    {
        var file = ResolveAudioFile(root, category, fileName, ct);
        return file.IsFailed ? file.ToResult() : new FileStream(file.Value.FullName, FileMode.Open,
            FileAccess.Read, FileShare.Read, 64 * 1024, FileOptions.Asynchronous | FileOptions.SequentialScan);
    }

    public Result<TrackArtwork> ReadArtwork(string root, string category, string fileName, CancellationToken ct)
    {
        var file = ResolveAudioFile(root, category, fileName, ct);
        return file.IsFailed ? file.ToResult() : TrackLibrary.ReadArtwork(file.Value, ct);
    }

    private static Result<DirectoryInfo> ResolveCategory(string root, string category)
    {
        var directory = TrackLibrary.FindChild(new DirectoryInfo(root), category);
        return directory is null
            ? new AppError(ErrorKind.NotFound, "Carpeta no encontrada.",
                "La carpeta de Remember seleccionada no existe. Comprueba que la raíz contiene Cortas y Largas.")
            : directory;
    }
}
