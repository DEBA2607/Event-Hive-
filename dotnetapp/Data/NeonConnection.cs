using Npgsql;

namespace dotnetapp.Data;

internal static class NeonConnection
{
    public static string Parse(string value)
    {
        if (!Uri.TryCreate(value, UriKind.Absolute, out var uri) ||
            uri.Scheme is not ("postgres" or "postgresql") ||
            string.IsNullOrEmpty(uri.Host) || uri.AbsolutePath.Length < 2)
            throw new InvalidOperationException("DATABASE_URL must be a PostgreSQL connection URL.");

        var parts = uri.UserInfo.Split(':', 2);
        if (parts.Length != 2 || parts.Any(string.IsNullOrEmpty))
            throw new InvalidOperationException("DATABASE_URL requires a user and password.");

        // Verify both the server certificate and its hostname even if the URL uses sslmode=require.
        return new NpgsqlConnectionStringBuilder
        {
            Host = uri.Host,
            Port = uri.IsDefaultPort ? 5432 : uri.Port,
            Database = Uri.UnescapeDataString(uri.AbsolutePath[1..]),
            Username = Uri.UnescapeDataString(parts[0]),
            Password = Uri.UnescapeDataString(parts[1]),
            SslMode = SslMode.VerifyFull,
            MaxPoolSize = 10,
            Timeout = 30
        }.ConnectionString;
    }
}
