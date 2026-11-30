using DjTracks.Api.Features.Library.GetTracks;
using DjTracks.Api.Features.Library.GetLibrarySummary;
using DjTracks.Api.Features.Library.GetSessions;
using DjTracks.Api.Features.Library.GetSessionTracklist;
using DjTracks.Api.Features.Library.GetRemember;
using DjTracks.Api.Features.Library.GetTrackFilters;
using DjTracks.Api.Features.Library.GetFilteredTracks;
using DjTracks.Api.Features.Library.GetTrackMetadata;
using DjTracks.Api.Features.Library.SessionMarks;
using DjTracks.Infrastructure.Library;

namespace DjTracks.Api.Features.Library;

public static class LibraryFeature
{
    public static IServiceCollection AddLibraryFeature(this IServiceCollection services) => services
        .AddSingleton<TrackLibrary>()
        .AddSingleton<SessionLibrary>()
        .AddSingleton<SessionMarkStore>()
        .AddSingleton<RememberLibrary>()
        .AddScoped<GetLibrarySummaryHandler>()
        .AddScoped<GetRememberHandler>()
        .AddScoped<GetSessionsHandler>()
        .AddScoped<GetSessionTracklistHandler>()
        .AddScoped<SessionMarksHandler>()
        .AddScoped<GetTracksHandler>()
        .AddScoped<GetTrackFiltersHandler>()
        .AddScoped<GetTrackMetadataHandler>()
        .AddScoped<GetFilteredTracksHandler>();

    public static RouteGroupBuilder MapLibraryFeature(this RouteGroupBuilder api)
    {
        api.MapGetTracks();
        api.MapGetLibrarySummary();
        api.MapGetSessions();
        api.MapGetRemember();
        api.MapGetSessionTracklist();
        api.MapSessionMarks();
        api.MapGetTrackFilters();
        api.MapGetFilteredTracks();
        api.MapGetTrackMetadata();
        return api;
    }
}
