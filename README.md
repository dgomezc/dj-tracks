# DJ Tracks

Reproductor autoalojado de música electrónica para explorar y escuchar una
biblioteca propia desde el navegador. La música y las playlists viven en el
sistema de archivos; PostgreSQL se utiliza únicamente para las estadísticas.

> **Uso en red local o VPN:** la UI y la API existentes no incluyen autenticación
> ni TLS. Subsonic tiene credenciales propias, pero no protege la UI ni el resto
> de la API. No expongas sus puertos directamente a Internet.

## Funcionalidades

- Biblioteca de **Tracks**, **Sessions** y **Remember**, con filtros, tags,
  carátulas y tracklists de sesiones.
- Reproducción con búsqueda, onda progresiva, cola, reproducción aleatoria y
  bucle. La cola se mantiene en memoria y se pierde al recargar la sesión.
- Marcas de sesiones guardadas por línea del tracklist, visibles y pulsables
  en la onda del reproductor.
- Playlists manuales y automáticas guardadas en archivos M3U. Las automáticas
  se actualizan contra un índice de la biblioteca al abrirlas o recargarlas.
- Historial y dashboard de escuchas: una reproducción cuenta tras 30 segundos
  efectivos. La música puede seguir sonando si PostgreSQL no está disponible.
- Temas seleccionables y modos claro y oscuro.
- Dos interfaces alternativas: Blazor Server y React/TypeScript, con las mismas
  bibliotecas, API, playlists, marcas y estadísticas.

## Biblioteca

Configura cuatro rutas absolutas: Tracks, Sessions, Remember y `dj-tracks-data`.
Las tres bibliotecas son independientes y solo necesitan lectura.
La raíz de datos debe existir y permitir lectura/escritura: la API crea dentro
`playlists`, `session-marks` y `tracks-waves`. No se configuran por separado
ni desde la interfaz.

```text
Tracks/
└── 2026/
    └── Day Instrumental/
        └── Artista - Título.mp3
Sessions/
└── 2026/
    └── Sesión/
        ├── Sesión.mp3
        └── Tracklist.txt
Remember/
├── Cortas/
│   └── Tema.mp3
└── Largas/
    └── Tema.mp3
dj-tracks-data/
├── playlists/
│   └── Mi playlist.m3u
├── session-marks/
└── tracks-waves/
```

Remember requiere las carpetas `Cortas` y `Largas`. Las playlists manuales
admiten Tracks y Remember, no Sessions. Los M3U relativos son portables si se
mantiene la relación entre carpetas; las rutas absolutas de Windows y las
diferencias de mayúsculas pueden requerir adaptación al pasar a Linux. Prueba
primero con copias. Consulta los formatos y reglas completos en el
[plan](docs/PLAN.md#convenciones-de-la-biblioteca).

## Desarrollo con Visual Studio

Requisitos: Visual Studio 2026, SDK .NET 10, Node.js 24 LTS o posterior en
`PATH` (para compilar React) y FFmpeg disponible para la API
en `PATH` o mediante `Waveform:BinaryFolder`. PostgreSQL es necesario para
guardar estadísticas, pero no para reproducir.

1. Abre `DjTracks.slnx` y selecciona el perfil **DJ Tracks (Api + UI)**.
2. Configura las rutas mediante user-secrets de la API. Crea antes la raíz
   de datos; sustituye estas rutas de ejemplo por las de tu equipo:

   ```powershell
   dotnet user-secrets set "Paths:Tracks" "D:\Music\Tracks" --project src\DjTracks.Api
   dotnet user-secrets set "Paths:Sessions" "D:\Music\Sessions" --project src\DjTracks.Api
   dotnet user-secrets set "Paths:Remember" "D:\Music\Remember" --project src\DjTracks.Api
   dotnet user-secrets set "Paths:Data" "D:\dj-tracks-data" --project src\DjTracks.Api
   ```

   Las opciones se leen una vez al arrancar: reinicia la API tras cambiarlas.
   No guardes rutas privadas en `appsettings.json`. Visual Studio no carga `.env`.
3. Para estadísticas, configura `ConnectionStrings:Statistics` mediante
   user-secrets del proyecto API. Por ejemplo, en una terminal PowerShell:

   ```powershell
   dotnet user-secrets set "ConnectionStrings:Statistics" "Host=<servidor>;Database=djtracks;Username=<usuario>;Password=<contraseña>" --project src\DjTracks.Api
   ```

   Sustituye los valores por los de tu base de datos. No publiques credenciales.
   La API intenta aplicar las migraciones al arrancar.
4. Inicia con F5. Las bibliotecas deben estar disponibles sin guardar ajustes.
   [Configuración](http://localhost:5050/settings) conserva el selector de
   temas y **Probar conexión** de PostgreSQL, sin formulario de rutas.

La UI usa `http://localhost:5050` y la API `http://localhost:5247`. Para
compilar desde la raíz: `dotnet build DjTracks.slnx`.

### UI alternativa React

Selecciona el perfil **DJ Tracks (Api + React)** y pulsa F5. Inicia la misma
API en `http://localhost:5247` y `DjTracks.React` en
`http://localhost:5051`. Usa las mismas rutas y conexión anteriores: el host
React no necesita secretos ni acceso a las carpetas de música. El perfil
**DJ Tracks (Api + UI)** y Blazor en `http://localhost:5050` se conservan.
Si instalas Node con Visual Studio abierto, reinicia Visual Studio para
que herede el `PATH`.

El build del proyecto .NET restaura npm cuando es necesario y compila la SPA.
`dotnet publish src\DjTracks.React -c Release` incluye sus assets, sin necesitar
un servidor Node en producción. No publiques los archivos TypeScript como si
fuesen un sitio estático aislado: el host sirve también los proxies de la API,
audio y miniaturas, y resuelve las rutas profundas de la SPA.

Para desarrollo con recarga en caliente, deja arrancados API y host React
y ejecuta en otra terminal:

```powershell
cd src\DjTracks.React\ClientApp
npm ci
npm run dev
```

Abre `http://localhost:5173`; Vite retransmite `/api`, `/artwork` y `/rest`
al host `5051`. Los breakpoints TypeScript pueden usarse en las herramientas
de desarrollo del navegador; el host y la API se depuran desde VS.
La comprobación de código es `npm run lint`, y `npm run build` comprueba
TypeScript estricto y genera la SPA. No hay tests generados.

La organización y los límites de los componentes se explican en
[Arquitectura, UI React](docs/ARQUITECTURA.md#15-ui-alternativa-react-f71).
La fase F7.1 está **aceptada y cerrada por petición del usuario** del
30/11/2026, con autorización de integración en `develop` mediante el PR #29.
Consulta su [checklist y limitaciones](docs/VALIDACIONES.md#f71-ui-alternativa-react).
Las colas son independientes por pestaña/interfaz y se pierden al recargar.
Los datos persistentes sí son comunes; los cambios externos se ven al abrir
o recargar, sin sincronización en tiempo real.

## Despliegue con Docker en Ubuntu

Para instalar **sin clonar ni compilar** usando la imagen de GHCR, consulta
[publicación y despliegue GHCR](docs/DESPLIEGUE-GHCR.md). La versión `v1.0.1`
incluye el contenedor unificado; su Compose lo llama `app`. Esta revisión
cambia su nombre a `dj-tracks` y separa los parámetros PostgreSQL; requiere
una imagen posterior y aún está pendiente de integración.

La opción siguiente construye las imágenes localmente desde el código fuente.
Para una guía paso a paso con conexión de clientes, consulte el tutorial
[Markdown](docs/DESPLIEGUE-DOCKER.md) o [HTML](docs/DESPLIEGUE-DOCKER.html).

Requisitos: Docker Engine y el plugin Docker Compose. Si la música está en
un NAS, monta y verifica las carpetas en Ubuntu antes de arrancar: Docker no
configura el montaje ni sus credenciales. Las bibliotecas necesitan permisos de
lectura y recorrido para UID 1654; `dj-tracks-data` necesita lectura/escritura.

1. En la raíz del proyecto, prepara la configuración:

   ```bash
   cp .env.example .env
   chmod 600 .env
   openssl rand -hex 32
   ```

   Edita `.env`: indica `TRACKS_PATH`, `SESSIONS_PATH`, `REMEMBER_PATH` y
   `DJ_TRACKS_DATA_PATH` con las cuatro rutas absolutas **del host**. Pega los
   64 caracteres generados en `POSTGRES_PASSWORD` y ajusta `UI_PORT` y `REACT_PORT` si es
   necesario. No compartas ni subas `.env`.
   `POSTGRES_HOST`, `POSTGRES_DB` y `POSTGRES_USER` tienen valores de ejemplo;
   la base y usuario deben corresponder al volumen existente.
2. Construye y arranca los servicios:

   ```bash
   docker compose config --quiet
   docker compose up -d --build
   docker compose ps
   ```

3. Abre `http://IP_DEL_SERVIDOR:5050` (Blazor) o `:5051` (React) desde
   la LAN/VPN: las bibliotecas ya están configuradas. En Configuración, pulsa **Probar conexión**: debe
   mostrar la migración inicial aplicada y ninguna pendiente.

Compose crea una base PostgreSQL nueva, independiente de la de desarrollo,
y ejecuta API y ambas UI en un solo contenedor `dj-tracks`. Solo publica las UI;
la API escucha únicamente en el loopback del contenedor. Los volúmenes conservan estadísticas y claves de Blazor;
M3U, marcas JSON y ondas se guardan bajo `DJ_TRACKS_DATA_PATH` del host.
Haz copias de seguridad y no uses `docker compose down -v` si deseas conservar
los datos. Cambiar la contraseña de `.env` no la cambia en una base ya creada.

Compose convierte `.env` en montajes y variables `Paths__*` de la API.
La API ve `/music/Tracks`, `/music/Sessions`, `/music/Remember` y
`/dj-tracks-data`, no las rutas del host. No lee `.env` ni `settings.json`.
Después de editar `.env`, ejecuta `docker compose up -d dj-tracks` para recrearla
con la nueva configuración; `docker compose restart` no actualiza su entorno.

React está incluido por defecto; el antiguo override `compose.react.yml` se
ha retirado. Ambas interfaces usan la misma API y montajes.
A diferencia del proxy Blazor, React expone las operaciones `/api` necesarias
para una SPA, incluidas las escrituras. **Solo LAN/VPN**: no añade autenticación
ni convierte esas rutas en seguras para Internet.

### Clientes Subsonic

Para habilitar el acceso configura un usuario y contraseña exclusivos:
en Docker, `SUBSONIC_USERNAME` y `SUBSONIC_PASSWORD` en `.env`; en Visual
Studio, `Subsonic:Username` y `Subsonic:Password` en los user-secrets de la
API. Sin ambos se rechazan las peticiones autenticadas. Reinicia o recrea la
API tras cambiar las credenciales. No compartas ni subas los secretos.

En Compose, conecta Tempus a `http://IP_DEL_SERVIDOR:5050` (o al puerto
`UI_PORT` configurado), con el usuario y contraseña elegidos y autenticación
por token. En VS la API escucha por defecto en `localhost:5247`, accesible
desde el emulador Android en `http://10.0.2.2:5247`; un móvil físico necesita
una dirección y escucha accesibles desde su red, protegidas por firewall.
La UI/API no están protegidas por esta autenticación. Limita el acceso a
LAN/VPN y usa HTTPS cuando sea posible: los tokens de URL pueden reutilizarse
si se interceptan o registran.

La corrección del catálogo de playlists fue aceptada globalmente por el usuario
el 30/11/2026. Evita abrir los MP3 con duración `#EXTINF` conocida
al listar playlists. Las
duraciones desconocidas y el detalle de una playlist todavía requieren leer
sus archivos; los fallos se devuelven explícitamente.
Las carátulas web y Subsonic ya están corregidas y validadas. Se ofrecen
carpetas, reproducción y playlists de solo lectura, además de `download` para
el MP3 original. Tempus también puede guardar audio usando `stream`; el
servidor no puede distinguirlo de una reproducción. Ver limitaciones y
checklist en [validaciones](docs/VALIDACIONES.md#f62-subsonic-pr-24).

### Actualizar una instalación existente

1. Detén la API y conserva una copia de playlists, marcas, `.env` y del
   antiguo volumen `api-data`. No borres volúmenes.
2. Crea `dj-tracks-data` y copia los M3U existentes a `playlists` y los JSON
   de marcas a `session-marks`, manteniendo sus nombres. Da lectura/escritura
   al UID 1654 en la raíz y en los archivos copiados.
3. **Ajusta las rutas de canciones en las copias de los M3U manuales**:
   se resuelven desde la nueva carpeta `playlists`. En Docker, por ejemplo,
   `../Tracks/2026/...` pasa a `../../music/Tracks/2026/...`; Remember sigue
   la misma regla. Conserva cabeceras, nombres e IDs. Las rutas absolutas
   `/music/Tracks/...` y `/music/Remember/...` no cambian.
   Las automáticas se reconstruyen al consultarlas conservando sus filtros.
4. Sustituye `PLAYLISTS_PATH` y `SESSION_MARKS_PATH` por
   `DJ_TRACKS_DATA_PATH` en `.env`; reconstruye con
   `docker compose up -d --build`. En Visual Studio, usa las cuatro claves
   `Paths:*` anteriores.
5. Las ondas se regeneran al reproducir; opcionalmente copia los JSON de
   `App_Data/Waveforms` del antiguo volumen a `tracks-waves` para reutilizar
   la caché si no cambian las rutas de audio, tamaño ni fecha de los archivos.

No hay migración automática, lectura alternativa del JSON de ajustes ni
borrado de los datos antiguos. Comprueba playlists y marcas antes de retirar
las copias. Una raíz de datos ausente o sin permisos impide iniciar la API;
una biblioteca temporalmente desconectada devuelve un error al consultarla.

La sección F6.1 de la [guía de despliegue y validación](docs/VALIDACIONES.md)
incluye permisos, backups, compatibilidad de M3U y comprobaciones manuales.

## Proyecto y documentación

La solución usa Blazor Server y React/TypeScript como interfaces alternativas,
ASP.NET Core Minimal API, EF Core y PostgreSQL. Se divide en `DjTracks.UI`,
`DjTracks.React`, `DjTracks.Api`, `DjTracks.Domain` y `DjTracks.Infrastructure`.
Más información:

- [Arquitectura](docs/ARQUITECTURA.md)
- [Plan y fases](docs/PLAN.md)
- [Validaciones y continuidad](docs/VALIDACIONES.md)
