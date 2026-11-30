using DjTracks.Api.Features.Library.GetTracks;
using DjTracks.Api.Features.Library.GetLibrarySummary;
using DjTracks.Api.Features.Library.GetSessions;
using DjTracks.Api.Features.Library.GetSessionTracklist;
using DjTracks.Api.Features.Library.GetRemember;
using DjTracks.Api.Features.Library.GetFilteredTracks;
using DjTracks.Api.Features.Library.SessionMarks;
using DjTracks.Api.Features.Library.GetTrackMetadata;
using DjTracks.Domain;
using FluentValidation;

namespace DjTracks.Api.Features.Library;

public sealed class GetTrackMetadataRequestValidator : AbstractValidator<GetTrackMetadataRequest>
{
    public GetTrackMetadataRequestValidator()
    {
        RuleFor(request => request.Library).Must(library => library is "Tracks" or "Sessions" or "Remember")
            .WithMessage("Elige Tracks, Sessions o Remember.");
        RuleFor(request => request.FileName).Must(name => PlaylistTrackReference.IsSegment(name)
                && name.EndsWith(".mp3", StringComparison.OrdinalIgnoreCase))
            .WithMessage("El fichero debe ser un nombre de archivo MP3, no una ruta.");
        RuleFor(request => request.Year).Must(PlaylistTrackReference.IsSegment)
            .When(request => request.Library is "Tracks" or "Sessions").WithMessage("Año no válido.");
        RuleFor(request => request.Style).Must(PlaylistTrackReference.IsSegment)
            .When(request => request.Library == "Tracks").WithMessage("Estilo no válido.");
        RuleFor(request => request.Session).Must(PlaylistTrackReference.IsSegment)
            .When(request => request.Library == "Sessions").WithMessage("Sesión no válida.");
        RuleFor(request => request.Category).Must(category => category is "Cortas" or "Largas")
            .When(request => request.Library == "Remember").WithMessage("Selecciona Cortas o Largas.");
    }
}

public sealed class GetLibrarySummaryRequestValidator : AbstractValidator<GetLibrarySummaryRequest>
{
    public GetLibrarySummaryRequestValidator() =>
        RuleFor(request => request.Library).Must(library => library is "Tracks" or "Sessions" or "Remember")
            .WithMessage("Elige Tracks, Sessions o Remember.");
}

public sealed class GetRememberRequestValidator : AbstractValidator<GetRememberRequest>
{
    public GetRememberRequestValidator() =>
        RuleFor(request => request.Category).Must(category => category is "Cortas" or "Largas")
            .WithMessage("Selecciona Cortas o Largas.");
}

public sealed class GetTracksRequestValidator : AbstractValidator<GetTracksRequest>
{
    private const string FolderNameMessage = "El año y el estilo deben ser nombres de carpeta, no rutas.";

    public GetTracksRequestValidator()
    {
        RuleFor(request => request.Year).NotNull().When(request => request.Style is not null)
            .WithMessage("Selecciona un año antes del estilo.");
        RuleFor(request => request.Year).Must(BeFolderName).When(request => request.Year is not null)
            .WithMessage(FolderNameMessage);
        RuleFor(request => request.Style).Must(BeFolderName).When(request => request.Style is not null)
            .WithMessage(FolderNameMessage);
    }

    private static bool BeFolderName(string? name) =>
        !string.IsNullOrWhiteSpace(name) && name is not ("." or "..")
        && name.IndexOfAny(['/', '\\', ':']) < 0 && !Path.IsPathRooted(name);
}

public sealed class GetSessionsRequestValidator : AbstractValidator<GetSessionsRequest>
{
    public GetSessionsRequestValidator()
    {
        RuleFor(request => request.Year).NotNull().When(request => request.Session is not null)
            .WithMessage("Selecciona un año antes de la sesión.");
        RuleFor(request => request.Year).Must(BeFolderName).When(request => request.Year is not null)
            .WithMessage("El año debe ser un nombre de carpeta, no una ruta.");
        RuleFor(request => request.Session).Must(BeFolderName).When(request => request.Session is not null)
            .WithMessage("La sesión debe ser un nombre de carpeta, no una ruta.");
    }

    private static bool BeFolderName(string? name) =>
        !string.IsNullOrWhiteSpace(name) && name is not ("." or "..")
        && name.IndexOfAny(['/', '\\', ':']) < 0 && !Path.IsPathRooted(name);
}

public sealed class GetSessionTracklistRequestValidator : AbstractValidator<GetSessionTracklistRequest>
{
    public GetSessionTracklistRequestValidator()
    {
        RuleFor(request => request.Year).Must(BeName)
            .WithMessage("El año debe ser un nombre de carpeta, no una ruta.");
        RuleFor(request => request.Session).Must(BeName)
            .WithMessage("La sesión debe ser un nombre de carpeta, no una ruta.");
        RuleFor(request => request.FileName).Must(name => BeName(name)
                && string.Equals(Path.GetExtension(name), ".mp3", StringComparison.OrdinalIgnoreCase))
            .WithMessage("El fichero debe ser un nombre de archivo MP3, no una ruta.");
    }

    public sealed class GetSessionMarksRequestValidator : AbstractValidator<GetSessionMarksRequest>
    {
        public GetSessionMarksRequestValidator()
        {
            RuleFor(request => request.Year).Must(SessionMarkValidation.BeName).WithMessage("Año no válido.");
            RuleFor(request => request.Session).Must(SessionMarkValidation.BeName).WithMessage("Sesión no válida.");
            RuleFor(request => request.FileName).Must(SessionMarkValidation.BeMp3).WithMessage("Fichero MP3 no válido.");
        }
    }

    public sealed class SaveSessionMarkRequestValidator : AbstractValidator<SaveSessionMarkRequest>
    {
        public SaveSessionMarkRequestValidator()
        {
            RuleFor(request => request.Year).Must(SessionMarkValidation.BeName).WithMessage("Año no válido.");
            RuleFor(request => request.Session).Must(SessionMarkValidation.BeName).WithMessage("Sesión no válida.");
            RuleFor(request => request.FileName).Must(SessionMarkValidation.BeMp3).WithMessage("Fichero MP3 no válido.");
            RuleFor(request => request.Line).Must(line => !string.IsNullOrWhiteSpace(line)
                && line.Length <= 10000 && !line.Contains('\n') && !line.Contains('\r'))
                .WithMessage("La línea debe contener texto en una sola línea.");
            RuleFor(request => request.Seconds).Must(seconds => seconds is null
                || (double.IsFinite(seconds.Value) && seconds.Value >= 0
                    && seconds.Value < TimeSpan.MaxValue.TotalSeconds - 1))
                .WithMessage("La posición debe ser un número no negativo.");
        }
    }

    internal static class SessionMarkValidation
    {
        public static bool BeName(string? name) => !string.IsNullOrWhiteSpace(name)
            && name is not ("." or "..") && name.IndexOfAny(['/', '\\', ':']) < 0 && !Path.IsPathRooted(name);

        public static bool BeMp3(string? name) => BeName(name)
            && string.Equals(Path.GetExtension(name), ".mp3", StringComparison.OrdinalIgnoreCase);
    }

    private static bool BeName(string? name) =>
        !string.IsNullOrWhiteSpace(name) && name is not ("." or "..")
        && name.IndexOfAny(['/', '\\', ':']) < 0 && !Path.IsPathRooted(name);
}

public sealed class GetFilteredTracksRequestValidator : AbstractValidator<GetFilteredTracksRequest>
{
    public GetFilteredTracksRequestValidator()
    {
        RuleForEach(request => request.Year).Must(BeFolderName)
            .When(request => request.Year is not null)
            .WithMessage("El año debe ser un nombre de carpeta, no una ruta.");
        RuleForEach(request => request.Group).Must(BeFolderName)
            .When(request => request.Group is not null)
            .WithMessage("El grupo debe ser un nombre de carpeta, no una ruta.");
        RuleForEach(request => request.Substyle).Must(BeSubstyle)
            .When(request => request.Substyle is not null)
            .WithMessage("El subestilo debe ser Instrumental o Vocal.");
    }

    private static bool BeSubstyle(string? value) =>
        value is not null && (value.Equals("Instrumental", StringComparison.OrdinalIgnoreCase)
            || value.Equals("Vocal", StringComparison.OrdinalIgnoreCase));

    private static bool BeFolderName(string? name) =>
        !string.IsNullOrWhiteSpace(name) && name is not ("." or "..")
        && name.IndexOfAny(['/', '\\', ':']) < 0 && !Path.IsPathRooted(name);
}
