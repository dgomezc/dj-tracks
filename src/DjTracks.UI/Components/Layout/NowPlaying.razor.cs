using DjTracks.Domain;
using DjTracks.UI.Shared;
using Microsoft.AspNetCore.Components;

namespace DjTracks.UI.Components.Layout;

public partial class NowPlaying
{
    [Parameter] public bool Compact { get; set; }

    [Inject] private AudioPlayerState Player { get; set; } = default!;
    [Inject] private HttpClient Http { get; set; } = default!;
    [Inject] private ILogger<NowPlaying> Logger { get; set; } = default!;

    private string? _artworkUrl;
    private string? _dataUrl;
    private string? _error;
    private bool _loading;
    private bool _disposed;
    private long _requestVersion;
    private Guid? _metadataId;
    private readonly CancellationTokenSource _metadataCancellation = new();

    protected override Task OnInitializedAsync()
    {
        Player.Changed += OnPlayerChanged;
        return RefreshAsync();
    }

    private void OnPlayerChanged() => _ = InvokeAsync(() => RefreshAsync());

    private Task ReloadAsync() => RefreshAsync(force: true);

    private Task RefreshAsync(bool force = false) =>
        Task.WhenAll(RefreshMetadataAsync(), RefreshArtworkAsync(force));

    private async Task RefreshMetadataAsync()
    {
        var current = Player.Current;
        if (_disposed || Compact || current is null || !current.Details.MetadataPending
            || current.Id == _metadataId)
            return;

        _metadataId = current.Id;
        var ct = _metadataCancellation.Token;
        try
        {
            var library = current.RememberCategory is not null ? "Remember"
                : current.SessionFolder is not null ? "Sessions" : "Tracks";
            var result = await Http.GetForResultAsync<TrackFile>(TrackMetadataUrl.Create(
                library, current.Details, current.SessionFolder, current.RememberCategory), Logger, ct);
            if (ct.IsCancellationRequested)
                return;
            Player.UpdateDetails(result.IsSuccess ? result.Value : current.Details with
            {
                MetadataPending = false, Warning = result.Errors[0].Message
            }, current.SessionFolder, current.RememberCategory);
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
            // La ficha ya no está activa.
        }
    }

    private async Task RefreshArtworkAsync(bool force)
    {
        if (_disposed)
            return;

        var url = Player.Current?.ArtworkUrl;
        if (!force && url == _artworkUrl)
        {
            StateHasChanged();
            return;
        }

        _artworkUrl = url;
        var version = ++_requestVersion;
        _dataUrl = null;
        _error = null;
        _loading = url is not null;
        StateHasChanged();
        if (url is null)
            return;

        var result = await Http.GetForResultAsync<TrackArtwork>(url, Logger);
        // Una respuesta atrasada no debe pintar la carátula de la pista anterior.
        if (_disposed || version != _requestVersion)
            return;

        _loading = false;
        if (result.IsFailed)
            _error = result.Errors[0].Message;
        else
            _dataUrl = result.Value.DataUrl;
        StateHasChanged();
    }

    private void OnImageError(string dataUrl)
    {
        if (dataUrl != _dataUrl)
            return;
        Logger.LogWarning("El navegador no pudo mostrar la carátula de {Title}", Player.Title);
        _error = "La imagen incrustada no se pudo mostrar. Comprueba la carátula del MP3.";
    }

    private static string Display(string? value) =>
        string.IsNullOrWhiteSpace(value) ? "Sin datos" : value;

    private static string Duration(double? seconds)
    {
        if (seconds is null)
            return "Sin datos";
        var duration = TimeSpan.FromSeconds(seconds.Value);
        return duration.TotalHours >= 1
            ? $"{(int)duration.TotalHours}:{duration.Minutes:00}:{duration.Seconds:00}"
            : $"{(int)duration.TotalMinutes}:{duration.Seconds:00}";
    }

    public void Dispose()
    {
        _disposed = true;
        Player.Changed -= OnPlayerChanged;
        _metadataCancellation.Cancel();
        _metadataCancellation.Dispose();
    }
}
