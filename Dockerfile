FROM node:26-bookworm-slim AS web
WORKDIR /web
COPY reactapp/package*.json ./
RUN npm ci --no-audit --no-fund
COPY reactapp/ ./
RUN npm run build

FROM mcr.microsoft.com/dotnet/sdk:11.0 AS api
WORKDIR /src
COPY dotnetapp/dotnetapp.csproj dotnetapp/packages.lock.json ./
RUN dotnet restore --locked-mode
COPY dotnetapp/ ./
RUN dotnet publish -c Release --no-restore -o /publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:11.0
WORKDIR /app
COPY --from=api /publish/ ./
COPY --from=web /web/dist/ ./wwwroot/
ENV ASPNETCORE_ENVIRONMENT=Production
USER $APP_UID
EXPOSE 10000
ENTRYPOINT ["dotnet", "dotnetapp.dll"]
