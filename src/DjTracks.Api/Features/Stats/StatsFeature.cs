using DjTracks.Api.Features.Stats.RecordPlayback;
using DjTracks.Api.Features.Stats.GetPlaybackStatistics;
using DjTracks.Api.Features.Stats.TestStatisticsConnection;
using DjTracks.Infrastructure.Stats;
using Microsoft.EntityFrameworkCore;

namespace DjTracks.Api.Features.Stats;

public static class StatsFeature
{
    public static IServiceCollection AddStatsFeature(this IServiceCollection services, IConfiguration configuration)
    {
        var connection = StatisticsConnection.Create(
            configuration["StatisticsDatabase:Host"],
            configuration["StatisticsDatabase:Database"],
            configuration["StatisticsDatabase:Username"],
            configuration["StatisticsDatabase:Password"],
            configuration.GetConnectionString("Statistics"));
        services.AddSingleton(connection);
        services.AddDbContext<StatisticsDbContext>((provider, options) =>
        {
            var settings = provider.GetRequiredService<StatisticsConnection>();
            if (settings.IsConfigured)
                options.UseNpgsql(settings.ConnectionString);
        });
        return services.AddScoped<RecordPlaybackHandler>()
            .AddScoped<GetPlaybackStatisticsHandler>()
            .AddScoped<TestStatisticsConnectionHandler>()
            .AddHostedService<InitializeStatisticsDatabase>();
    }

    public static void MapStatsFeature(this RouteGroupBuilder api)
    {
        api.MapRecordPlayback();
        api.MapGetPlaybackStatistics();
        api.MapTestStatisticsConnection();
    }
}
