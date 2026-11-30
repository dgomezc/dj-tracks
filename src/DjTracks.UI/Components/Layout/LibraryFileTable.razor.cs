using DjTracks.Domain;
using DjTracks.UI.Shared;
using Microsoft.AspNetCore.Components;

namespace DjTracks.UI.Components.Layout;

public partial class LibraryFileTable
{
    [Parameter, EditorRequired] public TrackFile[] Files { get; set; } = [];
    [Parameter, EditorRequired] public string Library { get; set; } = "";
    [Parameter] public string? Session { get; set; }
    [Parameter] public string? Category { get; set; }
    [Parameter] public bool ShowFolders { get; set; }
    [Parameter] public string AriaLabel { get; set; } = "";
    [Parameter] public string EmptyMessage { get; set; } = "";
    [Parameter] public EventCallback<TrackFile> OnPlay { get; set; }
    [Parameter] public EventCallback<TrackFile> OnEnqueue { get; set; }
    [Parameter] public EventCallback<TrackFile> OnAddToPlaylist { get; set; }

    [Inject] private HttpClient Http { get; set; } = default!;
    [Inject] private ILogger<LibraryFileTable> Logger { get; set; } = default!;
    [Inject] private AudioPlayerState Player { get; set; } = default!;

    private TrackFile[] _files = [];
    private readonly CancellationTokenSource _cancellation = new();

    protected override void OnInitialized() => _files = Files;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender)
            return;

        var ct = _cancellation.Token;
        try
        {
            foreach (var batch in Enumerable.Range(0, _files.Length).Where(i => _files[i].MetadataPending).Chunk(4))
            {
                ct.ThrowIfCancellationRequested();
                var results = await Task.WhenAll(batch.Select(async index =>
                {
                    var file = _files[index];
                    var result = await Http.GetForResultAsync<TrackFile>(
                        TrackMetadataUrl.Create(Library, file, Session, Category), Logger, ct);
                    return (Index: index, File: result.IsSuccess ? result.Value
                        : file with { MetadataPending = false, Warning = result.Errors[0].Message });
                }));
                if (ct.IsCancellationRequested)
                    return;

                _files = _files.ToArray();
                foreach (var result in results)
                {
                    _files[result.Index] = result.File;
                    Player.UpdateDetails(result.File, Session, Category);
                }
                StateHasChanged();
            }
        }
        catch (OperationCanceledException) when (ct.IsCancellationRequested)
        {
            // Cambiar de carpeta o abandonar la página cancela la carga anterior.
        }
    }

    private static string Display(TrackFile file, string? value) => file.MetadataPending ? "Cargando…"
        : string.IsNullOrWhiteSpace(value) ? "Sin datos" : value;

    private static string Duration(TrackFile file)
    {
        if (file.DurationSeconds is not { } seconds)
            return Display(file, null);
        var duration = TimeSpan.FromSeconds(seconds);
        return duration.TotalHours >= 1
            ? $"{(int)duration.TotalHours}:{duration.Minutes:00}:{duration.Seconds:00}"
            : $"{(int)duration.TotalMinutes}:{duration.Seconds:00}";
    }

    public void Dispose()
    {
        _cancellation.Cancel();
        _cancellation.Dispose();
    }
}
