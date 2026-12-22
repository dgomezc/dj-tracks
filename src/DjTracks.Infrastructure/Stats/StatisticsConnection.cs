using Npgsql;

namespace DjTracks.Infrastructure.Stats;

public sealed class StatisticsConnection
{
    private StatisticsConnection(string? connectionString) => ConnectionString = connectionString;

    public string? ConnectionString { get; }
    public bool IsConfigured => !string.IsNullOrWhiteSpace(ConnectionString);

    public static StatisticsConnection Create(string? host, string? database, string? username,
        string? password, string? existingConnectionString)
    {
        if (host is null && database is null && username is null && password is null)
            return new StatisticsConnection(existingConnectionString);

        if (string.IsNullOrWhiteSpace(host) || string.IsNullOrWhiteSpace(database)
            || string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(password))
            throw new InvalidOperationException(
                "La configuración StatisticsDatabase requiere Host, Database, Username y Password.");

        var builder = new NpgsqlConnectionStringBuilder
        {
            Host = host,
            Database = database,
            Username = username,
            Password = password
        };
        return new StatisticsConnection(builder.ConnectionString);
    }
}
