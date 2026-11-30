using DjTracks.Domain;
using DjTracks.Infrastructure.Library;
using DjTracks.Infrastructure.Settings;
using FluentResults;

namespace DjTracks.Api.Features.Library.GetTrackMetadata;

public sealed class GetTrackMetadataHandler(PathSettings settings, TrackLibrary tracks,
    SessionLibrary sessions, RememberLibrary remember, ILogger<GetTrackMetadataHandler> logger)
{
    public Result<TrackFile> Handle(GetTrackMetadataRequest request, CancellationToken ct)
    {
        try
        {
            var file = request.Library switch
            {
                "Tracks" => tracks.ResolveTrackFile(settings.Tracks, request.Year!, request.Style!, request.FileName, ct),
                "Sessions" => sessions.ResolveAudioFile(settings.Sessions, request.Year!, request.Session!, request.FileName, ct),
                "Remember" => remember.ResolveAudioFile(settings.Remember, request.Category!, request.FileName, ct),
                _ => Result.Fail<FileInfo>(new AppError(ErrorKind.Validation, "Biblioteca no válida.",
                    "Elige Tracks, Sessions o Remember."))
            };
            if (file.IsFailed)
                return file.ToResult();

            var details = TrackLibrary.ReadTrack(file.Value, ct);
            if (details.Warning is not null)
                logger.LogWarning("No se pudieron leer los tags de {Library}/{FileName}",
                    request.Library, request.FileName);
            return details with
            {
                Year = request.Library == "Remember" ? null : request.Year,
                Style = request.Library == "Tracks" ? request.Style : null
            };
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or NotSupportedException)
        {
            logger.LogError(ex, "No se pudieron leer los metadatos de {Library}/{FileName}",
                request.Library, request.FileName);
            return new AppError(ErrorKind.Unavailable, "No se pudieron leer los metadatos.",
                "Comprueba el fichero, los permisos y la disponibilidad del almacenamiento y vuelve a cargar.");
        }
    }
}
