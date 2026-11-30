using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace DjTracks.Infrastructure.Stats;

public sealed class StatisticsDbContextFactory : IDesignTimeDbContextFactory<StatisticsDbContext>
{
    public StatisticsDbContext CreateDbContext(string[] args)
    {
        var connection = StatisticsConnection.Create(
            Environment.GetEnvironmentVariable("StatisticsDatabase__Host"),
            Environment.GetEnvironmentVariable("StatisticsDatabase__Database"),
            Environment.GetEnvironmentVariable("StatisticsDatabase__Username"),
            Environment.GetEnvironmentVariable("StatisticsDatabase__Password"),
            Environment.GetEnvironmentVariable("ConnectionStrings__Statistics"));
        var connectionString = connection.ConnectionString
            ?? "Host=localhost;Database=djtracks;Username=postgres";
        var options = new DbContextOptionsBuilder<StatisticsDbContext>()
            .UseNpgsql(connectionString)
            .Options;
        return new StatisticsDbContext(options);
    }
}
