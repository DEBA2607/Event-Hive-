# Event Hive

Event Hive is a full-stack event management app. Attendees can browse events, organizers can create and manage listings, and administrators can approve or reject organizer requests.

Built with React 19, Vite, ASP.NET Core 11, Entity Framework Core and JWT authentication. Local development uses SQLite.

## Deploy on Render with Neon

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/DEBA2607/Event-Hive-)

1. Create an empty PostgreSQL database in [Neon](https://console.neon.tech/). Choose Singapore if available to match the Render region. Open **Connect**, select the pooled connection and copy the PostgreSQL URL without the surrounding shell command.
2. Click **Deploy to Render** above. Sign in and connect the GitHub repository. Confirm the web service is on the **Free** plan. Rename the service if the suggested name is unavailable.
3. Paste the Neon URL into `DATABASE_URL` in Render. Set `SeedAdminPassword` to a unique password of at least 12 characters. Render generates the JWT signing key. Never commit these values.
4. Deploy and wait for the service to show **Live**. Open the assigned HTTPS URL. Check `/healthz` and sign in as `admin@eventhive.com` with the password you chose. After confirming access, remove `SeedAdminPassword` from the Render environment. Changing it does not reset an existing admin.
5. Register a test organizer, approve it as admin, and create an event. The online database starts empty and is independent of your local accounts and events.

The Docker image serves the React build and the API from one origin. Changes to the connected main branch trigger deployments. Free services can take time to wake after inactivity. The app initializes a fresh schema on first startup. Plan database migrations before changing an existing schema.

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
