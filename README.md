# Event Hive

**[Open the live website](https://event-hive-deba2607.onrender.com/)** · [Create an account](https://event-hive-deba2607.onrender.com/signup) · [Run locally](#run-locally) · [Deploy your own instance](#deploy-your-own-instance)

Event Hive is a full-stack event management app. Attendees can find events by title or category, organizers can publish and update listings, and administrators decide who can publish.

> [!NOTE]
> The live site runs on Render’s free tier. After a period of inactivity, the first visit may take about a minute to load.

## Explore the app

Choose **Attendee** when you [sign up](https://event-hive-deba2607.onrender.com/signup) to start browsing immediately. Organizer accounts require administrator approval before sign-in.

| Role | What you can do |
| --- | --- |
| Attendee | Search by title or category, read event descriptions, and check ticket prices. |
| Organizer | Create, edit, and delete listings with an image, category, description, and ticket price. |
| Administrator | Review pending organizer applications and approve or reject each request. |

## Architecture

The [React frontend](./reactapp/src) sends requests to `/api`. During development, Vite forwards those requests to the [ASP.NET Core API](./dotnetapp/Controllers). On Render, one Docker container serves both the React build and the API.

| Layer | Technologies |
| --- | --- |
| Web interface | React 19, React Router, Bootstrap, Vite |
| API and authentication | ASP.NET Core 11, ASP.NET Core Identity, JWT |
| Data | Entity Framework Core 11, SQLite locally, PostgreSQL on Neon in production |
| Deployment | [Dockerfile](./Dockerfile) and [Render Blueprint](./render.yaml) |

## Run locally

Install Git, the .NET 11 SDK, Node.js 26 with npm, and PowerShell 7 on Windows. Clone the repository, then open two PowerShell terminals in the cloned folder.

```powershell
git clone https://github.com/DEBA2607/Event-Hive-.git
cd Event-Hive-
```

### 1. Start the API

In the first terminal, choose a local administrator password when prompted.

```powershell
cd dotnetapp
$env:ASPNETCORE_ENVIRONMENT = "Development"
$env:SeedAdminPassword = Read-Host "Choose an admin password of at least 8 characters" -MaskInput
dotnet run --no-launch-profile --urls http://127.0.0.1:5080
```

The first run creates a SQLite database. Sign in locally as `admin@eventhive.com` with the password you chose. You can skip the password prompt on later runs. Changing the variable does not reset an existing password.

### 2. Start the frontend

In the second terminal, run these commands from the repository root.

```powershell
cd reactapp
npm.cmd ci
npm.cmd start
```

Open the [local website](http://127.0.0.1:8081/) or browse the [Swagger API documentation](http://127.0.0.1:5080/swagger). If you restart the development API, sign in again to refresh your session.

### Verify the build

From the repository root, run `dotnet build dotnetapp` and `npm.cmd --prefix reactapp run build`.

## Deploy your own instance

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/DEBA2607/Event-Hive-)

1. Create an empty PostgreSQL database in [Neon](https://console.neon.tech/). Choose Singapore if available to match the Blueprint region. Under **Connect**, copy the pooled PostgreSQL URL without the surrounding shell command.
2. Select **Deploy to Render** above. Review the service name and confirm the **Free** plan. To deploy your own fork, connect that repository in Render instead.
3. Configure the variables below in Render and apply the Blueprint.
4. Once the service is **Live**, open its URL and check that `/healthz` returns `{"status":"ok"}`. Sign in as `admin@eventhive.com` with the password you set, then remove `SeedAdminPassword` from Render.
5. Register an organizer, approve the account as an administrator, and publish a test event. Confirm that an attendee can find it.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled PostgreSQL connection URL from Neon. |
| `SeedAdminPassword` | Unique password of at least 12 characters for the first administrator. |
| `JWT__Key` | Signing key generated automatically by the Render Blueprint. |

Keep secrets out of Git. The hosted database starts empty and stays separate from local accounts and events. The app creates tables on first startup. Plan migrations before changing an existing schema.

Render automatically deploys new commits to the connected `main` branch.
