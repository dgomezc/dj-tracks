# Publicación y despliegue con GHCR

Esta alternativa usa **una imagen** `ghcr.io/dgomezc/dj-tracks` para
contenedores independientes `ui` y `api`, y opcionalmente `react`.
PostgreSQL permanece separado. Está preparada para `linux/amd64`, no para
servidores ARM. Por defecto solo `ui` publica un puerto; la API y PostgreSQL
se comunican por la red de Compose. La UI
mantiene el proxy de audio y Subsonic. La imagen incluye FFmpeg y ejecuta
los procesos sin root, como UID 1654. React es opt-in y comparte la API y datos.

**Estado:** archivos preparados, pendientes de integración y de publicación y
validación real. No existe una versión publicada como consecuencia de esta
preparación. La etiqueta `v1.0.0` de los ejemplos es ilustrativa.

## 1. Configurar GitHub Actions y GHCR

1. Integra los archivos en la rama predeterminada del repositorio. La
   ejecución manual de un workflow solo está disponible cuando el archivo
   existe en esa rama. Verifica que la revisión que se va a etiquetar también
   contiene el Dockerfile y este workflow.
2. En **Settings → Actions → General**, habilita Actions y permite las
   acciones utilizadas por el repositorio. El workflow pide únicamente
   `contents: read` y `packages: write`. Revisa las políticas de la cuenta u
   organización si impiden esos permisos o la publicación.
3. Actions autentica en `ghcr.io` con el `GITHUB_TOKEN` automático del propio
   job: **no hay que crear un secreto ni un PAT**. La etiqueta OCI `source`
   vincula el paquete al repositorio. Si el paquete ya existía sin estar
   vinculado o no hereda permisos, en la configuración del paquete concede a
   este repositorio acceso de escritura para Actions.
4. Después de la primera publicación, abre el paquete `dj-tracks` en
   **GitHub → perfil → Packages → dj-tracks → Package settings**. En
   **Danger Zone → Change visibility**, selecciona **Public** y confirma.
   Los paquetes nuevos pueden ser privados; no supongas que la visibilidad
   del repositorio hace público el paquete. Comprueba el acceso anónimo desde
   un equipo sin sesión de GHCR. La publicación y el cambio de visibilidad son
   acciones separadas.

Referencias: [publicar imágenes con Actions](https://docs.github.com/en/actions/tutorials/publish-packages/publish-docker-images)
y [visibilidad y permisos de paquetes](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility).

## 2. Primera publicación y versiones

Una persona autorizada debe elegir una revisión validada que incluya estos
archivos y una versión **nueva**. Por ejemplo, desde un clon de mantenimiento:

```bash
git switch develop
git pull --ff-only origin develop
git tag v1.0.0
git push origin v1.0.0
```

El push de una etiqueta nueva `vMAJOR.MINOR.PATCH`, opcionalmente con sufijo
como `v1.0.0-rc.1`, inicia **Actions → Publicar imagen GHCR**. Revisa el log
del job y confirma que se ha publicado `ghcr.io/dgomezc/dj-tracks:v1.0.0`.
No se publica `latest`. El build usa el código de esa etiqueta y registra el
commit en `org.opencontainers.image.revision`.

Opcionalmente, **Actions → Publicar imagen GHCR → Run workflow** admite el
nombre de una etiqueta Git existente en el campo `version`; selecciona una
ref que contenga el workflow. El código construido es el de esa etiqueta, no
el de la rama elegida en el selector. Una etiqueta inexistente o con formato
inválido falla. Esto permite recuperar una primera publicación fallida.

**No muevas ni reutilices etiquetas Git o de imagen publicadas.** GHCR permite
sobrescribir etiquetas: el workflow rechaza un push que modifique una etiqueta,
pero una ejecución manual podría volver a publicar una etiqueta existente y
las imágenes base pueden cambiar. Para identificar de forma inmutable una
publicación, anota su digest `sha256` desde el resultado de Actions o Packages
y úsalo en Compose. Protege las etiquetas Git con las reglas disponibles en el
repositorio. El campo `revision` identifica el código fuente, no garantiza
que dos builds tengan el mismo digest.

## 3. Preparar Ubuntu sin clonar ni compilar

Instala [Docker Engine y el plugin Compose](https://docs.docker.com/engine/install/ubuntu/)
en Ubuntu `amd64`. Necesitas una IP accesible por LAN/VPN, el paquete GHCR
público y las cuatro carpetas existentes descritas en
[DESPLIEGUE-DOCKER.md](DESPLIEGUE-DOCKER.md#2-antes-de-empezar): Tracks,
Sessions, Remember y datos. Monta previamente cualquier NAS. UID 1654 necesita
lectura y recorrido de música y lectura/escritura en datos.

Crea un directorio dedicado y obtiene **ambos archivos de la misma etiqueta
Git** que la imagen, sustituyendo `v1.0.0` por la versión publicada:

```bash
mkdir -p ~/dj-tracks
cd ~/dj-tracks
curl -fL -o compose.ghcr.yml https://raw.githubusercontent.com/dgomezc/dj-tracks/v1.0.0/compose.ghcr.yml
curl -fL -o .env.example https://raw.githubusercontent.com/dgomezc/dj-tracks/v1.0.0/.env.example
cp -n .env.example .env
chmod 600 .env
nano .env
```

Si el repositorio es privado, transfiere esos dos archivos por un medio seguro
desde la revisión etiquetada en vez de usar las URL públicas. No sobreescribas
un `.env` existente. El servidor no necesita el repositorio, SDK ni código
fuente. Ajusta:

```dotenv
DJ_TRACKS_IMAGE=ghcr.io/dgomezc/dj-tracks:v1.0.0
TRACKS_PATH=/srv/music/Tracks
SESSIONS_PATH=/srv/music/Sessions
REMEMBER_PATH=/srv/music/Remember
DJ_TRACKS_DATA_PATH=/srv/dj-tracks-data
UI_PORT=5050
POSTGRES_PASSWORD=<contraseña-exclusiva-de-postgresql>
SUBSONIC_USERNAME=<usuario-subsonic>
SUBSONIC_PASSWORD=<contraseña-exclusiva-de-subsonic>
```

Sustituye los ejemplos por valores reales. Genera las contraseñas con
`openssl rand -hex 32`, una vez por contraseña; no las compartas. También
puedes usar `DJ_TRACKS_IMAGE=ghcr.io/dgomezc/dj-tracks@sha256:<digest>` con
el digest real de la publicación. Sin credenciales Subsonic, la web funciona
pero se rechaza el acceso autenticado de clientes.

```bash
docker compose -f compose.ghcr.yml config --quiet
docker compose -f compose.ghcr.yml pull
docker compose -f compose.ghcr.yml up -d
docker compose -f compose.ghcr.yml ps
```

`db` debe estar saludable y `api` y `ui` en ejecución. Abre
`http://IP_DEL_SERVIDOR:5050` (o el `UI_PORT` elegido): explora las tres
bibliotecas, reproduce y comprueba la interactividad; en Configuración usa
**Probar conexión**. Desde Tempus usa esa misma URL base y las credenciales
Subsonic. Verifica reproducción, carátulas y playlists. Los logs se consultan con
`docker compose -f compose.ghcr.yml logs --tail=100 api` o `ui`; pueden
contener datos sensibles.

La web y el resto de la API no tienen autenticación ni TLS. No publiques el
puerto en Internet; limita el acceso a LAN/VPN. La autenticación Subsonic no
protege la UI. `docker compose down -v` elimina volúmenes persistentes.

### UI React opcional

Para ejecutar React junto a Blazor y la misma API, descarga también el
override de la **misma etiqueta Git** de la imagen:

```bash
curl -fL -o compose.ghcr.react.yml https://raw.githubusercontent.com/dgomezc/dj-tracks/v1.0.0/compose.ghcr.react.yml
docker compose -f compose.ghcr.yml -f compose.ghcr.react.yml config --quiet
docker compose -f compose.ghcr.yml -f compose.ghcr.react.yml pull
docker compose -f compose.ghcr.yml -f compose.ghcr.react.yml up -d
docker compose -f compose.ghcr.yml -f compose.ghcr.react.yml ps
```

Sustituye `v1.0.0` por la etiqueta real; si el repositorio es privado,
transfiere el archivo por un medio seguro. Abre `http://IP_DEL_SERVIDOR:5051`
o el puerto `REACT_PORT` de `.env`: React debe mostrar las bibliotecas y
reproducir audio. Publica un segundo puerto, por lo que también debe limitarse
a LAN/VPN. Al operar o actualizar los servicios incluyendo React, utiliza
ambos argumentos `-f` como arriba y conserva también el override en la copia.
Las colas son independientes; los datos son compartidos.

## 4. Actualización, copia y rollback

Antes de cambiar de versión detén el tráfico y prepara una copia restaurable
de `.env`, `DJ_TRACKS_DATA_PATH`, las bibliotecas si corresponde, la base de
estadísticas y el volumen `dj-tracks_ui-keys`. Guarda el digest anterior y la
versión anterior de `compose.ghcr.yml`. Protege la copia: incluye secretos y
claves. Por ejemplo, en el directorio de despliegue y con espacio suficiente:

```bash
export DJ_TRACKS_BACKUP_IMAGE=ghcr.io/dgomezc/dj-tracks@sha256:<digest-real>
mkdir -m 700 backup
docker compose -f compose.ghcr.yml stop ui api
docker compose -f compose.ghcr.yml exec -T db pg_dump -U djtracks djtracks > backup/statistics.sql
cp -p .env compose.ghcr.yml backup/
sudo tar -C /srv -czf "$PWD/backup/dj-tracks-data.tar.gz" dj-tracks-data
docker run --rm --user 0 -v dj-tracks_ui-keys:/source:ro -v "$PWD/backup:/backup" \
  --entrypoint tar "$DJ_TRACKS_BACKUP_IMAGE" -C /source -czf /backup/ui-keys.tar.gz .
docker compose -f compose.ghcr.yml start api ui
```

Si React está activo, detén también `react` con ambos archivos `-f` antes
de copiar y vuelve a arrancarlo después. El ejemplo de `tar` usa
`/srv/dj-tracks-data`: adáptalo a tu ruta real.
Sustituye `<digest-real>` por el digest de la imagen instalada. El comando
para claves monta el volumen existente en solo lectura. Comprueba cada
comando, el contenido y la capacidad de restauración antes de proceder. El
directorio `backup` debe ser nuevo y no existir previamente. Para restaurar
la base o los archivos, usa un entorno detenido y sigue un procedimiento
de restauración ensayado; no sobrescribas datos actuales sin conservarlos.

Para actualizar, obtiene de la nueva etiqueta el `compose.ghcr.yml`
correspondiente, conservando el anterior y `.env`; cambia solo
`DJ_TRACKS_IMAGE` al nuevo tag o digest y ejecuta:

```bash
docker compose -f compose.ghcr.yml config --quiet
docker compose -f compose.ghcr.yml pull
docker compose -f compose.ghcr.yml up -d
docker compose -f compose.ghcr.yml ps
```

Repite las comprobaciones del navegador y cliente. Los volúmenes nombrados y
las rutas del host conservan los datos; no cambies el nombre del proyecto
Compose `dj-tracks`. La migración de estadísticas se aplica al arrancar.
Cambiar `POSTGRES_PASSWORD` en `.env` **no** cambia la contraseña de una base
ya creada.

Para volver atrás, detén los servicios, restaura el Compose y la referencia de
imagen anteriores y ejecuta los mismos comandos. **Volver a una imagen no
revierte migraciones ni cambios en datos**: una versión anterior podría no
entender la base o los archivos nuevos. Si es necesario, restaura una copia
compatible de base, datos y claves, asumiendo la pérdida de cambios posteriores,
antes de arrancar. Nunca borres volúmenes como paso de actualización o rollback.
