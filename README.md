# Event Hive

Event Hive is a full-stack event management app. Attendees can browse events, organizers can create and manage listings, and administrators can approve or reject organizer requests.

Built with React 19, Vite, ASP.NET Core 11, Entity Framework Core and JWT authentication. Local development uses SQLite.

## Run locally

Install the .NET 11 SDK and Node.js 26 with npm. Open two PowerShell terminals at the repository root.

### API

```powershell
cd dotnetapp
$env:ASPNETCORE_ENVIRONMENT = "Development"
$env:SeedAdminPassword = Read-Host "Choose an admin password of at least 8 characters" -MaskInput
dotnet run --no-launch-profile --urls http://127.0.0.1:5080
```

Use PowerShell 7 for the masked prompt. The first run creates a local database. Sign in as `admin@eventhive.com` using the password you chose. You can omit the password prompt on later runs. Changing the variable does not reset an existing account.

The [API documentation](http://127.0.0.1:5080/swagger) is available in development. Restarting the development API invalidates previous sign-in tokens.

### Web app

```powershell
cd reactapp
npm.cmd ci
npm.cmd start
```

Open [Event Hive](http://127.0.0.1:8081). Vite forwards API requests to port 5080. Register as an attendee for immediate access or as an organizer to request approval.

### Build

Run `dotnet build` in `dotnetapp` and `npm.cmd run build` in `reactapp`.

Keep credentials and local databases out of Git. For a non-development environment, configure the connection string and JWT issuer, audience and signing key through a secret store or environment variables.
