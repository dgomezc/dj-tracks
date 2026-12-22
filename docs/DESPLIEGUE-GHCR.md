# Publicación y despliegue con GHCR

La imagen `ghcr.io/dgomezc/dj-tracks` ejecuta **API, Blazor y React juntos
en un único contenedor `dj-tracks`**. PostgreSQL permanece en un contenedor separado.
Está preparada para `linux/amd64`, no para ARM. Blazor y React publican un
puerto cada uno; la API solo escucha en el loopback del contenedor. Ambas UI
mantienen los proxies de audio y Subsonic. FFmpeg y los tres procesos funcionan
sin root, como UID 1654. Las colas son independientes; los datos se comparten.
Tini recoge procesos huérfanos y el supervisor detiene los demás procesos y
termina el contenedor si uno falla; Compose puede reiniciarlo.
El nombre fijo `dj-tracks` impide iniciar simultáneamente otra instalación
que utilice ese mismo nombre en el mismo servidor Docker.

**Estado:** `v1.0.0` corresponde al despliegue anterior de tres contenedores.
`v1.0.1` contiene la aplicación unificada, pero su Compose llama `app` al
servicio y configura una cadena de conexión. Esta revisión fija `dj-tracks`
y separa los parámetros PostgreSQL; requiere una imagen posterior que incluya
el código de esta revisión, aún pendiente de integración y publicación.
La validación visual y el despliegue real en Ubuntu siguen pendientes.

## 1. Configurar GitHub Actions y GHCR

1. Integra los archivos en la rama predeterminada del repositorio. La
   ejecución manual de un workflow solo está disponible cuando el archivo
   existe en esa rama. Verifica que la revisión que se va a etiquetar también
   contiene el Dockerfile y este workflow.
2. En **Settings → Actions → General**, habilita Actions y permite las
   acciones utilizadas. El workflow automático pide `contents: write`,
   `packages: write` y `pull-requests: write`. La comprobación de resumen usa
   solo `contents: read`. Revisa las políticas que impidan esos permisos.
3. Actions autentica en `ghcr.io` con el `GITHUB_TOKEN` automático del propio
   job: **no hay que crear un secreto ni un PAT**. La etiqueta OCI `source`
   vincula el paquete al repositorio. Si el paquete ya existía sin estar
   vinculado o no hereda permisos, en la configuración del paquete concede a
   este repositorio acceso de escritura para Actions.
4. Después de la primera publicación, abre el paquete `dj-tracks` en
   **GitHub → perfil → Packages → dj-tracks → Package settings**. En
   **Danger Zone → Change visibility**, si no es público, selecciona **Public**
   y confirma.
   Los paquetes nuevos pueden ser privados; no supongas que la visibilidad
   del repositorio hace público el paquete. Comprueba el acceso anónimo desde
   un equipo sin sesión de GHCR. La publicación y el cambio de visibilidad son
   acciones separadas.

Referencias: [publicar imágenes con Actions](https://docs.github.com/en/actions/tutorials/publish-packages/publish-docker-images)
y [visibilidad y permisos de paquetes](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility).

## 2. Publicación de versiones

Cada PR mergeado en `develop`, también si solo modifica documentación o
configuración, debe contener `## Resumen de cambios` con texto no vacío
(máximo 4000 bytes). La plantilla lo incluye y el workflow **Comprobar resumen
del PR / Resumen de cambios** lo comprueba antes del merge. Una vez integrada
esta automatización, configura esa comprobación como obligatoria en una regla
de protección de `develop`; no se ha activado automáticamente. Sin protección,
GitHub permite mergear aunque falle.

El workflow **Publicar versión del PR** asigna la siguiente versión estable
incrementando PATCH, guarda la asignación y el resumen en la etiqueta Git
anotada y construye exactamente el commit del merge. Publica imagen, GitHub
Release, comentario en el PR y resumen del job. El resumen también se
incluye en metadatos de la imagen y en «Acerca de / Novedades» de ambas UI;
se presenta como texto, no como HTML de GitHub. No se consulta GitHub al abrir
la aplicación. En desarrollo aparece explícitamente «Desarrollo».

Los trabajos de publicación se serializan con la cola de GitHub Actions;
GitHub admite hasta 100 ejecuciones pendientes y no garantiza su orden. Una
reconciliación programada cada 30 minutos solicita de nuevo los PR posteriores
a la integración de esta automatización que no tengan asignación, imagen, Release
o comentario coincidente. No verifica el contenido de una imagen existente
salvo al reintentar la publicación. Los fallos de permisos, Actions deshabilitado, programaciones
retrasadas o un resumen inválido requieren intervención; revisa Actions.
También puedes abrir **Actions → Publicar versión del PR → Run workflow**,
introducir el número del PR y revisar el resultado. La misma asignación se
recupera de la etiqueta;
si ya existe una imagen se comprueba su revisión y resumen y no se sobrescribe.
No se mueve ninguna etiqueta. No debe borrarse ni editarse la etiqueta
anotada: es el registro de recuperación. Si faltaba resumen, corrige el cuerpo
del PR y vuelve a ejecutar; después de asignar versión se conserva el resumen
original aunque se edite el PR. Una publicación incompleta debe revisarse antes
de reintentar: etiqueta, imagen, Release y comentario son pasos independientes.

No se confía en que una etiqueta creada con `GITHUB_TOKEN` lance otro workflow:
la imagen se publica en la misma ejecución. Los trabajos usan el código ya
mergeado, que debe ser revisado antes de autorizar su ejecución con permisos de
publicación. No se ejecuta código de PR no mergeados con esos permisos.

### Publicación manual de etiquetas antiguas

**Actions → Publicar imagen GHCR → Run workflow** permite publicar una
etiqueta Git antigua existente que todavía no tenga imagen; rechaza imágenes
existentes y etiquetas reservadas para un PR automático. Para recuperar un PR
usa el workflow anterior. No se publica `latest`; el commit se registra en
`org.opencontainers.image.revision`. `v1.0.0` ya está publicada.

**No muevas ni reutilices etiquetas Git o de imagen publicadas.** GHCR permite
sobrescribir etiquetas: los workflows comprueban que no exista la imagen antes
de publicarla, pero no impiden modificaciones realizadas fuera de ellos y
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

Crea un directorio dedicado y obtiene **ambos archivos de una misma etiqueta
Git** que ya incluya esta revisión. Sustituye `VERSION_PUBLICADA` por su
nombre real posterior a `v1.0.1`, una vez publicada:

```bash
mkdir -p ~/dj-tracks
cd ~/dj-tracks
VERSION=VERSION_PUBLICADA
curl -fL -o compose.ghcr.yml "https://raw.githubusercontent.com/dgomezc/dj-tracks/$VERSION/compose.ghcr.yml"
curl -fL -o .env.example "https://raw.githubusercontent.com/dgomezc/dj-tracks/$VERSION/.env.example"
cp -n .env.example .env
chmod 600 .env
nano .env
```

Si el repositorio es privado, transfiere esos dos archivos por un medio seguro
desde la revisión etiquetada en vez de usar las URL públicas. No sobreescribas
un `.env` existente. El servidor no necesita el repositorio, SDK ni código
fuente. Ajusta:

```dotenv
DJ_TRACKS_IMAGE=ghcr.io/dgomezc/dj-tracks:VERSION_PUBLICADA
TRACKS_PATH=/srv/music/Tracks
SESSIONS_PATH=/srv/music/Sessions
REMEMBER_PATH=/srv/music/Remember
DJ_TRACKS_DATA_PATH=/srv/dj-tracks-data
UI_PORT=5050
REACT_PORT=5051
POSTGRES_HOST=dj-tracks_db
POSTGRES_DB=djtracks
POSTGRES_USER=djtracks
POSTGRES_PASSWORD=<contraseña-exclusiva-de-postgresql>
SUBSONIC_USERNAME=<usuario-subsonic>
SUBSONIC_PASSWORD=<contraseña-exclusiva-de-subsonic>
```

Sustituye los ejemplos por valores reales. Genera las contraseñas con
`openssl rand -hex 32`, una vez por contraseña; no las compartas. También
puedes usar `DJ_TRACKS_IMAGE=ghcr.io/dgomezc/dj-tracks@sha256:<digest>` con
el digest real de la publicación. Sin credenciales Subsonic, la web funciona
pero se rechaza el acceso autenticado de clientes.
Compose usa `POSTGRES_DB`, `POSTGRES_USER` y `POSTGRES_PASSWORD` tanto para
inicializar PostgreSQL como para configurar la API; `POSTGRES_HOST` es el
nombre interno del servicio. PostgreSQL solo usa estos valores para inicializar
un volumen nuevo: cambiar `.env` no cambia una base ya creada. Conserva los
valores existentes al actualizar o administra PostgreSQL primero.

```bash
docker compose -f compose.ghcr.yml config --quiet
docker compose -f compose.ghcr.yml pull
docker compose -f compose.ghcr.yml up -d
docker compose -f compose.ghcr.yml ps
```

`dj-tracks_db` debe estar saludable y `dj-tracks` en ejecución. Abre
`http://IP_DEL_SERVIDOR:5050` para Blazor y `http://IP_DEL_SERVIDOR:5051`
para React, o los puertos elegidos en `UI_PORT` y `REACT_PORT`: explora las
tres bibliotecas, reproduce y comprueba la interactividad en ambas; en
Configuración usa **Probar conexión**. Desde Tempus usa una de esas URL base
y las credenciales Subsonic. Verifica reproducción, carátulas y playlists.
Los logs se consultan con `docker compose -f compose.ghcr.yml logs --tail=100 dj-tracks`
o `dj-tracks_db`; pueden contener datos sensibles.

El supervisor configura los puertos **internos** 8080 (Blazor), 8081 (React)
y `127.0.0.1:8082` (API); no es necesario configurar `ApiBaseUrl` ni las
rutas YARP. `UI_PORT` y `REACT_PORT` cambian solo los puertos del host.
El puerto de la API no es accesible desde otros contenedores. Las variables
`Paths__*`, `StatisticsDatabase__Host`, `StatisticsDatabase__Database`,
`StatisticsDatabase__Username`, `StatisticsDatabase__Password` y `Subsonic__*`
son configuradas por Compose. El código construye la cadena con Npgsql; la
imagen ejecuta los tres procesos en Production sin configurar esa variable
en Compose. Si se establece alguno de los cuatro valores `StatisticsDatabase`,
los cuatro son obligatorios y tienen precedencia sobre
`ConnectionStrings:Statistics`; una configuración incompleta impide el
arranque sin mostrar credenciales. Si no se establece ninguno, se conserva
`ConnectionStrings:Statistics` para Visual Studio y user-secrets.

Para arrancar la imagen sin Compose para la aplicación, mantén PostgreSQL
disponible en la red Docker y configura las mismas rutas y variables. Por
ejemplo, con `dj-tracks_db` ya saludable en la red creada por el Compose anterior y sin
`dj-tracks` ocupando los puertos:

```bash
docker compose -f compose.ghcr.yml stop dj-tracks
set -a; . ./.env; set +a
docker run -d --name dj-tracks-manual --network dj-tracks_default \
  -p "${UI_PORT:-5050}:8080" -p "${REACT_PORT:-5051}:8081" \
  -e "StatisticsDatabase__Host=$POSTGRES_HOST" \
  -e "StatisticsDatabase__Database=$POSTGRES_DB" \
  -e "StatisticsDatabase__Username=$POSTGRES_USER" \
  -e "StatisticsDatabase__Password=$POSTGRES_PASSWORD" \
  -e "Subsonic__Username=$SUBSONIC_USERNAME" -e "Subsonic__Password=$SUBSONIC_PASSWORD" \
  -e Paths__Tracks=/music/Tracks -e Paths__Sessions=/music/Sessions \
  -e Paths__Remember=/music/Remember -e Paths__Data=/dj-tracks-data \
  --mount "type=bind,src=$TRACKS_PATH,dst=/music/Tracks,readonly" \
  --mount "type=bind,src=$SESSIONS_PATH,dst=/music/Sessions,readonly" \
  --mount "type=bind,src=$REMEMBER_PATH,dst=/music/Remember,readonly" \
  --mount "type=bind,src=$DJ_TRACKS_DATA_PATH,dst=/dj-tracks-data" \
  --mount type=volume,src=dj-tracks_ui-keys,dst=/home/app/.aspnet/DataProtection-Keys \
  "$DJ_TRACKS_IMAGE"
```

`.env` debe contener valores válidos también como variables de shell para ese
ejemplo. No ejecutes simultáneamente ambos contenedores. Para volver a Compose,
detén y elimina únicamente `dj-tracks-manual`, y arranca `dj-tracks` con Compose.

La web y el resto de la API no tienen autenticación ni TLS. No publiques el
puertos en Internet; limita el acceso a LAN/VPN. La autenticación Subsonic no
protege las UI. `docker compose down -v` elimina volúmenes persistentes.

## 4. Actualización, copia y rollback

Antes de cambiar de versión detén el tráfico y prepara una copia restaurable
de `.env`, `DJ_TRACKS_DATA_PATH`, las bibliotecas si corresponde, la base de
estadísticas y el volumen `dj-tracks_ui-keys`. Guarda el digest anterior y la
versión anterior de `compose.ghcr.yml`. Protege la copia: incluye secretos y
claves. Por ejemplo, en el directorio de despliegue y con espacio suficiente:
estos comandos corresponden al Compose unificado. Si aún utilizas el Compose
de `v1.0.0`, sustituye `stop dj-tracks` por `stop ui react api`,
`exec -T dj-tracks_db` por `exec -T db` y `start dj-tracks` por
`start api ui react` mientras uses esos archivos antiguos.
En el Compose de `v1.0.1`, sustituye `stop dj-tracks` y `start dj-tracks`
por `stop app` y `start app`, respectivamente.

```bash
export DJ_TRACKS_BACKUP_IMAGE=ghcr.io/dgomezc/dj-tracks@sha256:<digest-real>
mkdir -m 700 backup
docker compose -f compose.ghcr.yml stop dj-tracks
docker compose -f compose.ghcr.yml exec -T dj-tracks_db sh -c 'exec pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' > backup/statistics.sql
cp -p .env compose.ghcr.yml backup/
sudo tar -C /srv -czf "$PWD/backup/dj-tracks-data.tar.gz" dj-tracks-data
docker run --rm --user 0 -v dj-tracks_ui-keys:/source:ro -v "$PWD/backup:/backup" \
  --entrypoint tar "$DJ_TRACKS_BACKUP_IMAGE" -C /source -czf /backup/ui-keys.tar.gz .
docker compose -f compose.ghcr.yml start dj-tracks
```

El ejemplo de `tar` usa `/srv/dj-tracks-data`: adáptalo a tu ruta real.
Sustituye `<digest-real>` por el digest de la imagen instalada. El comando
para claves monta el volumen existente en solo lectura. Comprueba cada
comando, el contenido y la capacidad de restauración antes de proceder. El
directorio `backup` debe ser nuevo y no existir previamente. Para restaurar
la base o los archivos, usa un entorno detenido y sigue un procedimiento
de restauración ensayado; no sobrescribas datos actuales sin conservarlos.

Para actualizar, obtiene de la nueva etiqueta el `compose.ghcr.yml`
correspondiente, conservando el anterior y `.env`; cambia solo
`DJ_TRACKS_IMAGE` al nuevo tag o digest y ejecuta:

Si actualizas desde `v1.0.0`, tras verificar las copias ejecuta primero
`docker compose -f compose.ghcr.yml down` **con el Compose antiguo**, sin
`-v`, para retirar los tres contenedores anteriores. Después reemplaza el
archivo por el de la nueva versión y continúa; los volúmenes se conservan.
Si actualizas desde `v1.0.1`, haz lo mismo con su Compose para retirar el
antiguo servicio `app` antes de iniciar `dj-tracks`.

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
