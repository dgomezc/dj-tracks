FROM mcr.microsoft.com/dotnet/sdk:10.0-noble AS build
WORKDIR /source
COPY NuGet.Config ./
COPY src/ src/
RUN dotnet publish src/DjTracks.Api/DjTracks.Api.csproj -c Release -o /out/api -p:UseAppHost=false \
    && dotnet publish src/DjTracks.UI/DjTracks.UI.csproj -c Release -o /out/ui -p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble AS final
USER root
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg \
    && apt-get clean && rm -rf /var/lib/apt/lists \
    && mkdir -p /home/app/.aspnet/DataProtection-Keys \
    && chmod 700 /home/app/.aspnet/DataProtection-Keys \
    && chown -R app:app /home/app/.aspnet
COPY --from=build /out/api/ /app/api/
COPY --from=build /out/ui/ /app/ui/
WORKDIR /app/ui
ENV ASPNETCORE_HTTP_PORTS=8080 HOME=/home/app
EXPOSE 8080
USER $APP_UID
CMD ["dotnet", "DjTracks.UI.dll"]
