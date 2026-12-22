FROM node:24-bookworm-slim AS client
WORKDIR /source/src/DjTracks.React/ClientApp
COPY src/DjTracks.React/ClientApp/package*.json ./
RUN npm ci --no-fund --no-audit
COPY src/DjTracks.React/ClientApp/ ./
COPY src/DjTracks.UI/wwwroot/theme.css /source/src/DjTracks.UI/wwwroot/theme.css
RUN npm run build

FROM mcr.microsoft.com/dotnet/sdk:10.0-noble AS build
WORKDIR /source
COPY NuGet.Config ./
COPY src/ src/
COPY --from=client /source/src/DjTracks.React/ClientApp/dist/ src/DjTracks.React/ClientApp/dist/
RUN dotnet publish src/DjTracks.Api/DjTracks.Api.csproj -c Release -o /out/api -p:UseAppHost=false \
    && dotnet publish src/DjTracks.UI/DjTracks.UI.csproj -c Release -o /out/ui -p:UseAppHost=false \
    && dotnet publish src/DjTracks.React/DjTracks.React.csproj -c Release -o /out/react -p:BuildReact=false -p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble AS final
USER root
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg python3-minimal tini \
    && apt-get clean && rm -rf /var/lib/apt/lists \
    && mkdir -p /home/app/.aspnet/DataProtection-Keys \
    && chmod 700 /home/app/.aspnet/DataProtection-Keys \
    && chown -R app:app /home/app/.aspnet
COPY --from=build /out/api/ /app/api/
COPY --from=build /out/ui/ /app/ui/
COPY --from=build /out/react/ /app/react/
COPY release-info.json /app/release-info.json
COPY deploy/supervisor.py /app/supervisor.py
WORKDIR /app
ENV HOME=/home/app DJTRACKS_RELEASE_INFO=/app/release-info.json \
    ASPNETCORE_ENVIRONMENT=Production DOTNET_ENVIRONMENT=Production
EXPOSE 8080 8081
USER $APP_UID
ENTRYPOINT ["/usr/bin/tini", "--", "python3", "/app/supervisor.py"]
