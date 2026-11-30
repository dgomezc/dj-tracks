# Arquitectura de DJ Tracks

Guía obligatoria para todo desarrollo nuevo. Describe la estructura, la nomenclatura y el
flujo que ya siguen las llamadas existentes (`GET /api/library/tracks`, playlists
y streaming). El diseño original de una llamada completa está en
[`arquitectura/flujo-get-tracks.html`](arquitectura/flujo-get-tracks.html).
Ese diseño histórico incluye ajustes JSON ya retirados; la sección 13 describe
la configuración vigente.

Principios: KISS y YAGNI. Vertical Slices simplificado: sin MediatR, sin repositorios
genéricos, sin clientes HTTP intermedios ni clases de errores por feature.

## 1. Proyectos y dependencias

| Proyecto | Responsabilidad | Depende de | Paquetes clave |
|---|---|---|---|
| `DjTracks.Domain` | Contratos compartidos API ↔ UI (records), `AppError`/`ErrorKind` | — | FluentResults |
| `DjTracks.Infrastructure` | Ficheros, tags, rutas, onda y EF Core | Domain | TagLibSharp, FFMpegCore, Logging.Abstractions |
| `DjTracks.Api` | Minimal API en vertical slices | Domain, Infrastructure | FluentValidation (+ DependencyInjectionExtensions) |
| `DjTracks.UI` | Blazor Server + Blazor Blueprint; llama a la API por HTTP | Domain | BlazorBlueprint.Components, BlazorBlueprint.Icons.Lucide |
| `DjTracks.React` | Host ASP.NET/YARP y SPA React/TypeScript alternativa | Domain; fuentes compartidas de miniaturas de UI | React, Vite, Tailwind, shadcn/Radix, Lucide, React Router |

La UI **nunca** referencia Infrastructure ni la API: solo se comunica por HTTP.

### Carga progresiva de los listados web

Tracks (también filtros), Sessions y Remember solicitan `includeMetadata=false`:
se enumeran los archivos sin abrir MP3 y `TrackFile.MetadataPending` distingue
tags pendientes de tags ausentes. Sin ese parámetro se mantiene la respuesta
completa, también para los consumidores internos/Subsonic.

`LibraryFileTable` comparte las columnas y la carga posterior de las tres
bibliotecas. Después del primer render interactivo (`OnAfterRenderAsync`) llama
por HTTP a `GET /api/library/metadata`, en grupos de hasta cuatro peticiones
paralelas. Cada grupo completado actualiza la tabla sin limitar sus filas.
El slice `GetTrackMetadata` valida biblioteca y segmentos, resuelve el archivo
con las bibliotecas existentes y reutiliza `TrackLibrary.ReadTrack`. No modifica
archivos ni añade caché/BD. La lectura de tags usa `ReadStyle.PictureLazy` de
TagLibSharp para no cargar el contenido de las imágenes incrustadas.
Errores individuales se muestran junto al fichero;
los tags ausentes solo muestran «Sin datos» una vez leídos.

Cada listado se identifica por su array original: al cambiar carpeta/filtros,
recargar o salir se destruye la tabla y se cancelan sus peticiones pendientes,
sin aplicar respuestas antiguas. Las miniaturas usan peticiones independientes
con `loading="lazy"` y `decoding="async"`, sin esperar a los tags. Se incorporan
tras el primer render interactivo, no durante prerender, para que las imágenes
lentas no ocupen las conexiones del navegador antes de iniciar Blazor.
Reproducir/encolar no espera a los metadatos: `AudioPlayerState.UpdateDetails`
completa las entradas pendientes sin cambiar el audio ni `PlaybackVersion`.
Si se abandona el listado, `NowPlaying` obtiene los tags de la entrada activa
pendiente para que no quede incompleta al reproducirla desde la cola.

## 2. Flujo de una llamada

```
Página .razor ─► code-behind .razor.cs ─► Http.GetForResultAsync / PutForResultAsync (UI/Shared)
      ─── HTTP ───►
Program.cs ─► grupo /api + ValidationFilter ─► <Caso>RequestValidator (FluentValidation)
      ─► <Caso>Endpoint.Handle ─► <Caso>Handler.HandleAsync ─► Infrastructure
      ◄─ Result<T> ◄─ ToHttpResult() ─► 200 JSON | ProblemDetails
      ◄─── HTTP ───
Result<T> (AppError) ─► estado de la página (_listing / _error / _errors)
```

Qué hace cada capa:

| Capa | Responsabilidad | No hace |
|---|---|---|
| Página (`.razor`) | Marcado y binding | Lógica ni HTTP |
| Code-behind (`.razor.cs`) | Construye la URL, llama con las extensiones, pinta `Result` | `try/catch` HTTP, leer `ProblemDetails` |
| `HttpClientResultExtensions` | HTTP → `Result<T>`; errores de red/JSON → `AppError`; log | Traducir HTTP → `ErrorKind` |
| `ValidationFilter` | Ejecuta el validador de cada parámetro `*Request` → 400 | Reglas de negocio |
| `<Caso>RequestValidator` | **Formato** del request (obligatorio, nombre de carpeta…) | Disco, configuración |
| `<Caso>Endpoint` | Declara ruta y request; delega en el handler; `ToHttpResult()` | Lógica, `try/catch` |
| `<Caso>Handler` | **Negocio**: rutas tipadas, disco, orquestar Infrastructure, logs; devuelve `Result<T>` | Conocer HTTP |
| Infrastructure | Acceso a ficheros/tags y rutas tipadas; `Result` para fallos esperables | Mensajes HTTP |
| `UseExceptionHandler()` integrado | Excepciones **imprevistas** → log + 500 ProblemDetails | — |

## 3. Estructura de carpetas y nomenclatura

```
src/DjTracks.Api/
├─ Program.cs                         registro explícito + grupo /api
├─ Shared/
│  ├─ ValidationFilter.cs             filtro único del grupo /api
│  └─ ResultExtensions.cs             Result<T> → IResult
└─ Features/<Feature>/                p. ej. Library, Settings, Streaming, Playlists, Stats
   ├─ <Feature>Feature.cs             Add<Feature>Feature() · Map<Feature>Feature()
   ├─ <Feature>Validators.cs          todos los validadores de la feature
   └─ <Caso>/                         p. ej. GetTracks, GetSessions
      ├─ <Caso>.Endpoint.cs           record <Caso>Request + static class <Caso>Endpoint
      └─ <Caso>.Handler.cs            sealed class <Caso>Handler

src/DjTracks.Domain/                  records de contrato (TrackListing, ManualPlaylist…) y AppError.cs
src/DjTracks.Infrastructure/<Área>/   p. ej. Library/TrackLibrary.cs, Settings/PathSettings.cs
src/DjTracks.UI/
├─ Shared/HttpClientResultExtensions.cs
└─ Components/Pages/<Página>.razor + <Página>.razor.cs
```

La forma de onda de Tracks se genera en Infrastructure mediante `IWaveformGenerator`
y FFMpegCore. El slice `Streaming/GetTrackWaveform` envía los valores de la envolvente en bloques
NDJSON durante la primera generación y la UI los dibuja al recibirlos; después
entrega la caché JSON de `Paths:Data/tracks-waves` en un solo bloque. La UI controla
el seek en `WaveformPlayer`; no accede al sistema de ficheros ni invoca FFmpeg.

La cola de reproducción se mantiene únicamente en la UI, en el servicio scoped
`AudioPlayerState`, mediante entradas `QueuedTrack` con identificador independiente
(sin repetir la URL de audio de un archivo). `PlaybackQueue` muestra y modifica esa
cola y se suscribe a sus cambios para actualizar la pista activa; `MainLayout`
enlaza controles y eventos de fin del audio. No accede a ficheros ni crea casos de
uso HTTP: reutiliza las URLs de streaming y onda resueltas desde Tracks. La cola
no es una playlist persistente; su estado se pierde al recargar la sesión.

La ficha `NowPlaying` se muestra en la zona principal del layout y se suscribe
al mismo estado para seguir la pista seleccionada, incluso al avanzar desde la
cola. Cada entrada conserva los tags básicos del listado (sin volver a leerlos
en la UI) y la URL de carátula. El code-behind obtiene `TrackArtwork` mediante
`GetForResultAsync`: el slice `Streaming/GetTrackArtwork`, con validación de los
mismos identificadores que el audio, resuelve el archivo mediante `TrackLibrary`
y lee la imagen incrustada con TagLibSharp. Prioriza `FrontCover`, o la primera
imagen si no hay portada frontal. Devuelve JSON con una URL de datos de imagen
(JPEG, PNG, GIF o WebP), o `dataUrl: null` si no existe ninguna. No carga imágenes
externas ni añade caché/persistencia. Los errores se presentan en la ficha sin
detener el audio; las respuestas atrasadas no sustituyen la portada de la pista
actual. Año/estilo son las carpetas de la biblioteca, no los tags del MP3.

Sessions usa `Library/GetSessions` para Año → carpeta de sesión → MP3 y
`Streaming/StreamSession` para el audio con Range. Ambos reciben identificadores
de carpetas/fichero, nunca rutas del cliente, y validan formato con FluentValidation.
`SessionLibrary` reutiliza la navegación, lectura de tags y resolución segura de
`TrackLibrary`: ambas estructuras tienen dos niveles de carpetas. El contrato
`SessionListing` distingue carpeta de sesión de estilo (el `Style` de sus archivos
es nulo). Las sesiones se ordenan por nombre descendente; con `yyyy-MM-dd - Nombre`
las recientes aparecen primero. No se interpreta ni exige una fecha válida.
Las carpetas sin fecha se admiten al mismo nivel y siguen el mismo orden por nombre.
`SessionListing.Tracklists` devuelve nombres de TXT candidatos de la carpeta actual
(vacío en los niveles de años/carpetas). `SessionLibrary` reconoce `Tracklist.txt`,
el nombre base de un MP3 o el nombre completo de la carpeta con `.txt`, y estos
dos últimos precedidos por `Tracklist - ` o seguidos por ` - Tracklist`.
La comparación es ordinal sin distinguir mayúsculas, se excluyen enlaces y no
se recorren subcarpetas. Se conservan todos los candidatos ordenados por nombre:
no se elige uno ni se interpreta su contenido en F2.1.

La página Sessions llama por HTTP desde su code-behind, sin acceso a ficheros.
Añade un MP3 a la cola mediante su URL de streaming, con `SessionFolder` en
`QueuedTrack` para identificar su procedencia en la ficha. URLs de carátula/onda
son opcionales en el contrato, pero tanto Tracks como Sessions las proporcionan.
`Streaming/GetSessionWaveform` resuelve el MP3 desde la raíz Sessions y reutiliza
`TrackWaveformCache` y el generador progresivo existentes (misma invalidación por
ruta completa, tamaño y modificación). `Streaming/GetSessionArtwork` reutiliza
la lectura de imagen incrustada de `TrackLibrary` a través de `SessionLibrary`.
Ambos tienen sus requests/validadores/handlers y errores relativos a Sessions.
Al cambiar de entrada se sustituyen onda y portada, sin conservar datos atrasados;
la ficha muestra la carpeta de sesión, no un estilo. Play y añadir usan las mismas
URLs; añadir conserva audio/posición y rechaza duplicados. Esta ampliación se
incorpora a F2.1 por petición del usuario. La lectura del contenido del `.txt`
sigue fuera de F2.1. No se añaden playlists ni BD.

F2.2 incorpora `Library/GetSessionTracklist`: recibe año, carpeta y nombre del
MP3 (no una ruta ni nombre arbitrario de TXT). El handler carga la raíz Sessions
y delega en `SessionLibrary.ReadTracklistAsync`; primero resuelve el audio con
las comprobaciones de `TrackLibrary` y usa el mismo detector de candidatos que
el listado. Lee solo el primer candidato ordenado por nombre, por decisión del
usuario; sin concatenar ni probar otro si falla el primero. Devuelve
`SessionTracklist(FileName, Content)`: ambos nulos cuando no hay TXT, contenido
vacío si el fichero está vacío. Lee UTF-8 estricto por defecto y detecta BOM
Unicode; no escribe, cachea ni interpreta el contenido.

`QueuedTrack.TracklistUrl` es opcional; Sessions lo proporciona tanto en Play
como en añadir. `SessionTracklistPanel`, dentro de `NowPlaying`, recibe esa URL
y llama por HTTP con `GetForResultAsync`. Al cambiar de sesión borra el contenido
anterior y versiona peticiones para descartar respuestas atrasadas; al pasar a
Tracks o vaciar la cola deja de mostrarse. Se mantiene al navegar porque depende
de la cola, no de la carpeta explorada. Recargar obtiene cambios del TXT sin
recrear audio ni onda. Razor presenta el texto escapado, con saltos de línea,
scroll y ajuste de líneas largas; no `MarkupString`, parser de canciones ni
enlaces a posiciones temporales. Ausencia, vacío, carga y errores tienen estado
visible independiente del audio.
La ficha distribuye información y tracklist en dos columnas flexibles cuando
su ancho disponible lo permite; si no, el tracklist pasa debajo. No depende del
ancho total de la ventana (el panel lateral también ocupa espacio).

Remember tiene un solo nivel de carpetas: `Cortas`/`Largas` (identificadores
exactos validados, no rutas). `RememberLibrary` resuelve la categoría con
`TrackLibrary.FindChild`; reutiliza las operaciones internas de lectura de tags,
resolución de MP3 e imagen incrustada, sin simular año/estilo ni duplicarlas.
`RememberListing(Category, Files)` contiene `TrackFile` con Year/Style nulos.
Los helpers extraídos mantienen el comportamiento de Tracks y Sessions.

Slices explícitos `Library/GetRemember`, `Streaming/StreamRemember`,
`GetRememberWaveform` y `GetRememberArtwork`: handlers cargan Settings.Remember,
Result/AppError y logging; audio Range y la misma caché/generador de onda por
ruta completa. El listado no recorre subcarpetas y las entradas reparse point
se excluyen también de la resolución directa.
La página Remember llama por HTTP desde su code-behind, selector Cortas/Largas
con Cortas inicial, tabla Blueprint y Play/añadir. `QueuedTrack.RememberCategory`
opcional se conserva en ambos caminos para ficha y cola, sin TracklistUrl;
NowPlaying distingue categoría de año/estilo y no mantiene el tracklist de una
sesión anterior. F3.1 no añadió playlists persistentes, filtrado de Tracks ni BD.

F4.1 añade `Features/Playlists` con slices explícitos GetPlaylists, GetPlaylist,
CreatePlaylist, RenamePlaylist, DeletePlaylist, AddPlaylistTrack, RemovePlaylistTrack
y LoadPlaylist. Cada endpoint delega en su handler; requests validados por
FluentValidation, respuestas `Result<T>` y traducción estándar de AppError.
`M3uPlaylistStore` (singleton) recibe `PathSettings` por DI y guarda
cada playlist como `<nombre saneado>.m3u` en la carpeta de playlists, reescrito en
cada operación (crear, renombrar, añadir, quitar, borrar). El nombre visible va en
`#PLAYLIST:` y el ID estable en `#DJTRACKS-ID:`; los IDs de entrada se derivan de
la referencia. Cada entrada es `#EXTINF` + ruta relativa a la carpeta de playlists
(absoluta si está en otra unidad); al leer, la ruta se traduce de nuevo a una
referencia de Tracks (año/estilo/fichero) o Remember (Cortas|Largas/fichero).
Los `#EXTINF` existentes se conservan y solo se leen tags de las canciones nuevas.
Los JSON `<id:N>.json` de F4.1 se convierten una vez a M3U y se borran.
`ManualPlaylist(Id, Name, Entries)` y `PlaylistEntry(Id, Track)` usan referencias
`PlaylistTrackReference` con biblioteca/identificadores relativos, nunca rutas
absolutas ni URLs de la API. Su validación de formato compartida también comprueba
el contenido persistido. Solo Tracks/Remember, sin Sessions. No se repiten referencias
idénticas y se conserva el orden de incorporación.

El store serializa lectura/modificación/escritura mediante un semáforo por proceso;
guarda primero un temporal, hace flush a disco y lo mueve sobre el destino.
No crea raíces de almacenamiento ausentes ni sobrescribe un M3U inválido (ruta
fuera de las bibliotecas, ID repetido o nombre inválido). Un M3U externo sin ID
recibe uno derivado del nombre de archivo. Rechaza enlaces de archivos gestionados
y expone fallos de formato/E/S con log. Un proceso de API por carpeta de playlists;
no se coordina con editores externos ni otras instancias.
`PlaylistTrackResolver` resuelve las referencias con las bibliotecas existentes
y reutiliza `TrackLibrary.ReadTrack` para tags actuales, sin escanear toda la
carpeta por canción. Cualquier referencia ausente cancela la carga completa
antes de cambiar la cola; la playlist sigue editable para quitarla.

`Playlists.razor.cs` gestiona por HTTP nombres, entradas y carga. Crear y renombrar
usan `PlaylistDialog` (`BbDialog` con Cancelar/Aceptar; el error de la API se queda
en el modal), compartido por el panel lateral («+» y lápiz por playlist) y por
`/playlists`, donde esos botones solo se muestran sin lateral (`.narrow-only`).
Reproducir o encolar una canción usa `GET playlists/{id}/playback?entryId=` para
resolver solo esa entrada; sin `entryId` resuelve toda la playlist.
Construye URLs
de streaming/onda/portada con los mismos identificadores y orden de query que
Tracks/Remember; `AudioPlayerState.Enqueue` conserva audio/posición y rechaza
duplicados también entre un listado y una playlist. No guarda URLs en el M3U.
`AddToPlaylist` es un selector Sheet reutilizado por Tracks/Remember;
`PlaylistSidebar` muestra nombres/contadores/enlaces de gestión. Ambos hacen HTTP
en code-behind con `HttpClientResultExtensions` (GET/POST/PUT/DELETE).
`PlaylistChanges`, scoped y sin HTTP ni datos, notifica cambios al panel lateral
del mismo circuito y avisa del renombrado (`Renamed`) para que `/playlists`
actualice el nombre sin recargar. Recargar actualiza cambios de otras ventanas; no hay watcher
ni sincronización automática entre circuitos en esta fase. `/playlists` en la
cabecera mantiene la gestión accesible cuando el lateral se oculta en móvil.
La cola sigue en memoria: editar/borrar una playlist no modifica la cola ya cargada.

F4.3 amplía el contrato existente `ManualPlaylist` con `Filters` opcional
(`AutomaticPlaylistFilters`: Years, Styles, IncludeRemember). Nulo identifica
una manual; presente, una automática, incluso con cero canciones. Se conserva
el contrato compartido para reutilizar lectura, renombrado, borrado y reproducción.
`GenerateAutomaticPlaylist` expone POST `playlists/automatic` y PUT
`playlists/{id}/automatic`; `GetAutomaticPlaylistOptions` expone GET
`playlists/automatic/options`. La UI obtiene opciones y genera por HTTP,
con los mismos validadores, Result/AppError y registro explícito de handlers.

`TrackLibrary.GetAutomaticOptions` lee años y estilos completos de las carpetas,
sin tags. Desde F4.4, la generación resuelve referencias mediante
`PlaylistLibraryIndex`, sin cambiar los filtros de `/tracks`.
El alias `Night Intrumental` se presenta/filtra como `Night Instrumental`, pero
las referencias conservan el nombre real de la carpeta. La generación incluye
todas las coincidencias y, opcionalmente, las dos categorías de Remember, sin
filtrar estas por año/estilo. No lee Sessions ni usa BD.

`M3uPlaylistStore.GenerateAsync` genera bajo el mismo semáforo que las otras
operaciones, sin escribir hasta resolver las bibliotecas requeridas. Guarda el
snapshot de canciones y los filtros normalizados en un solo M3U mediante la
escritura atómica existente. `#DJTRACKS-AUTO-V1:<JSON compacto>` es un comentario
M3U que los reproductores externos pueden ignorar. El lector valida esos
metadatos y rechaza duplicados, contenido corrupto o versiones desconocidas sin
sobrescribirlos. Renombrar conserva los filtros; regenerar conserva ID/nombre,
sustituye todas las entradas y relee tags para `#EXTINF`. Añadir/quitar canciones
de una automática devuelve 409; no se convierte una manual por esta ruta.
Un resultado sin coincidencias se guarda vacío. Desde F4.4, un año seleccionado
desaparecido aporta cero coincidencias sin perder su filtro; una categoría de
Remember ausente falla sin guardar parcialmente.

`AutomaticPlaylistDialog` usa `BbDialog`, dos `BbMultiSelect` y `BbCheckbox`;
Cancelar/Escape descartan cambios, los errores se muestran dentro y un guardado
correcto actualiza el detalle y el lateral del circuito. Conserva selecciones
guardadas aunque ya no estén entre las opciones actuales para poder quitarlas.
`PlaylistSidebar` separa manuales/automáticas y ofrece crear ambas; `/playlists`
mantiene la gestión sin lateral, muestra filtros y ofrece editar/regenerar.
`AddToPlaylist` solo lista manuales, también desde el reproductor. Play, añadir
a cola y cargar reutilizan el playback existente. F4.4 añade resolución viva al
abrir/recargar, sin modificar la onda ni sus datos.

F4.4 registra `PlaylistLibraryIndex` como singleton en Infrastructure y
`PlaylistLibraryIndexWorker` como hosted service en la API, dentro de
`AddPlaylistsFeature`. No añade endpoints: reutiliza listado, detalle, generación
y playback. El índice contiene solo `PlaylistTrackReference`, ordenadas por
año descendente/estilo/fichero y luego Remember Cortas/Largas/fichero.
`TrackLibrary.IndexReferences` y `RememberLibrary.IndexReferences` reutilizan
la enumeración de MP3 y exclusión de enlaces, sin abrir tags ni recorrer Sessions.
Se indexan Tracks y Remember por separado: una automática sin Remember no depende
de su disponibilidad.

Cada raíz conserva referencias, revisión de cambios, error y `FileSystemWatcher`.
Un semáforo serializa escaneos/resoluciones. La vigilancia se inicia antes del
escaneo; los eventos solo incrementan la revisión y escriben en un canal acotado
de capacidad uno. El worker agrupa ráfagas durante 250 ms y refresca las raíces
invalidadas fuera del callback. Al iniciar y cada hora (`PeriodicTimer`) fuerza
un reescaneo para recuperar eventos perdidos en red. Un error/overflow invalida
el índice y recrea el watcher; si no puede vigilar, registra un aviso y mantiene
el reescaneo de respaldo. Un fallo de lectura registra log y `AppError`; no
publica resultados parciales ni referencias antiguas como éxito.

Cada resolución comprueba acceso a la raíz aun con caché limpia: desconectada
no equivale a vacía. Remember exige ambas categorías. Los errores se reintentan
al consultar; un año eliminado simplemente deja de aportar referencias. Tras
reiniciar la API con otras rutas se reconstruye el índice y su vigilancia;
no hay guardado de ajustes ni recarga dinámica de configuración.
El token del host cancela esperas/timer/escaneos y DI libera los watchers.

`M3uPlaylistStore` resuelve las automáticas al listar, abrir o cargar playback;
generar/editar filtros fuerza reescaneo. Compara referencias ordenadas con el
snapshot del M3U y solo reescribe si cambian, conservando ID/nombre/filtros,
IDs de entradas estables y `#EXTINF` conocidos. Lee tags solo de referencias
nuevas al escribir; una nueva referencia inaccesible cancela el guardado.
Al cambiar raíces, un snapshot automático con rutas locales MP3 de la antigua
configuración se descarta y se reconstruye únicamente desde filtros/índice;
nunca se reproduce esa ruta obsoleta. Metadatos corruptos o versiones
desconocidas siguen protegidos. Las manuales no tienen esta excepción: siguen
rechazando referencias ajenas a las raíces configuradas.

Decisión confirmada: la pantalla abierta no se actualiza espontáneamente.
Abrir o «Volver a cargar playlists» refresca detalle, catálogo y contadores del
lateral mediante `PlaylistChanges`; sin polling ni eventos del watcher hacia
la UI. El worker no escribe M3U: se sincroniza al consultarlo desde DJ Tracks,
no solo por abrirlo en un reproductor externo. El audio y la cola ya cargada
permanecen intactos; cargar resuelve las coincidencias actuales antes de encolar,
sin duplicados ni iniciar/interrumpir reproducción. Un único proceso de API
por carpeta de playlists sigue siendo el límite de concurrencia soportado.

F4.2a sustituye los controles nativos del pie por `BottomPlayer` (Razor,
code-behind y módulo JS aislado). `MainLayout` conserva la ficha grande, el
tracklist y el panel de cola; pasa al reproductor el estado de apertura de la cola.
La barra usa `NowPlaying Compact` para reutilizar la lectura HTTP de la carátula,
el descarte de respuestas atrasadas y los datos de la entrada activa.
`IconButton` y `BbSlider` presentan los controles; añadir a playlist reutiliza
`AddToPlaylist` con referencias de Tracks/Remember, nunca de Sessions.

`BottomPlayer` mantiene volumen/mute durante el circuito y enlaza un único
`audio` por `PlaybackVersion`. El módulo JS escucha eventos reales del audio,
actualiza los tiempos y la regla de la onda en el navegador y solo notifica a
.NET play/pausa, fallos y fin de pista. La cola sigue usando `AudioPlayerState`,
con el mismo control de versiones para descartar eventos atrasados; abrir
paneles, navegar y cambiar shuffle/bucle no recrean el audio.
Los errores de autoplay/audio se muestran y registran, sin convertir un inicio
bloqueado en éxito. Se desconectan listeners y observadores al liberar la barra.
Un `ResizeObserver` ajusta `--player-height` para reservar espacio bajo el contenido.
La onda agrupa los valores RMS por ancho visible para mantener barras separadas y
pinta una línea de posición; `UnavailableChanged` permite mostrar el seek
alternativo solo si la onda falla. No hay endpoints, persistencia ni paquetes nuevos.
El generador calcula 1024 valores RMS estéreo: media de los cuadrados de ambos
canales PCM normalizados a [-1, 1) y de todas las tramas del intervalo, seguida de
raíz cuadrada. Acumula en `double` y no mezcla los canales antes de elevar al
cuadrado, evitando cancelación de fase. Frente al máximo absoluto anterior,
un bombo breve no llena de amplitud máxima todo el tramo. Es una envolvente
de energía, no una medición de loudness perceptual ni una copia del algoritmo de
Beatport; no usa filtros de graves, ganancia automática ni normalización por canción.
Al reducir la onda al ancho del canvas se promedia la energía (cuadrados RMS),
ponderando el solapamiento temporal de cada intervalo, y se toma su raíz; no
se vuelven a escoger máximos.
Tras agrupar, el dibujo aplica a `rms` una curva visual fija:
`level * (1 + 0.75 * (1 - level))`, con `level = min(1, rms)`.
Da más presencia a niveles bajos/medios sin multiplicar toda la señal por una
ganancia que recorte los altos. Es creciente en 0–1 y conserva cero y uno:
no usa el máximo de la pista ni los bloques recibidos, y no aplica raíz adicional.
El límite de dibujo sigue en el 88 % de la altura y el silencio en una línea
mínima de 1 px. Esta escala visual ya no es lineal ni representa una medición
proporcional de amplitud; no altera el cálculo RMS, el audio ni la caché v2.
Solo se dibujan barras cuyo intervalo está cargado por completo: permanecen
estables mientras llegan los siguientes datos.

Se conservan los nombres `Peaks`/`TotalPeakCount` en los contratos NDJSON/JSON;
desde esta revisión sus valores representan RMS, no picos absolutos.
La caché usa versión **2**: una entrada v1 se regenera y sustituye al abrirla,
también en Tracks, Sessions y Remember. No depende del borrado manual de archivos.
El generador finaliza cada intervalo antes de enviarlo en bloques de 16;
retiene el último hasta terminar el PCM, incluso si la duración de los tags
subestima la decodificada. El resultado se calcula también sin callback.

Tracks, Sessions
y Remember desactivan el buffering de respuesta antes del primer bloque NDJSON
y hacen flush tras cada línea. El progreso visual usa porcentajes enteros para
evitar decimales con coma en atributos/estilos del componente Blueprint.


| Elemento | Nombre | Namespace |
|---|---|---|
| Caso de uso | Verbo + sustantivo: `GetTracks`, `GetSessions`, `CreatePlaylist` | — |
| Request | `<Caso>Request` (record, propiedades anulables) | `DjTracks.Api.Features.<Feature>.<Caso>` |
| Endpoint | `static class <Caso>Endpoint` con `Map<Caso>(this RouteGroupBuilder api)` y `private static Handle(...)` | ídem |
| Handler | `sealed class <Caso>Handler` (constructor primario) con `HandleAsync(...)` | ídem |
| Validador | `<Caso>RequestValidator : AbstractValidator<<Caso>Request>` | `DjTracks.Api.Features.<Feature>` |
| Feature | `static class <Feature>Feature` | `DjTracks.Api.Features.<Feature>` |
| Respuesta | Record de Domain si la UI lo consume (`TrackListing`, `ManualPlaylist`) | `DjTracks.Domain` |

## 4. Receta: añadir un caso de uso

1. **Domain**: crea el record de respuesta si la UI lo necesita.
2. **Infrastructure**: añade o amplía la clase del área. Devuelve `Result<T>` con
   `new AppError(...)` para fallos esperables (carpeta inexistente…); deja propagar el resto.
3. **Endpoint** (`<Caso>.Endpoint.cs`):
   ```csharp
   public sealed record GetSessionsRequest(string? Year);

   public static class GetSessionsEndpoint
   {
       public static void MapGetSessions(this RouteGroupBuilder api) =>
           api.MapGet("library/sessions", Handle).WithTags("Library");

       private static async Task<IResult> Handle([AsParameters] GetSessionsRequest request,
           GetSessionsHandler handler, CancellationToken ct) =>
           (await handler.HandleAsync(request, ct)).ToHttpResult();
   }
   ```
   Query string → `[AsParameters]`; cuerpo JSON → parámetro sin atributo (`CreatePlaylistRequest request`).
   La ruta es relativa al grupo `/api` (sin barra inicial).
4. **Handler** (`<Caso>.Handler.cs`): `Task<Result<T>> HandleAsync(<Caso>Request request, CancellationToken ct)`.
   Recibe `PathSettings` por DI si necesita rutas, aplica reglas de negocio y
   captura solo las excepciones de E/S esperables con log y mensaje propio.
   Si no hay operaciones asíncronas, usa `Result<T> Handle(...)` y un endpoint
   síncrono; no añadas `Task` ni `async` artificiales.
5. **Validador** en `<Feature>Validators.cs`: solo formato. Las reglas auxiliares son métodos
   `private static bool Be…` dentro del validador que las usa.
6. **Registro** en `<Feature>Feature.cs`: `.AddScoped<<Caso>Handler>()` en `Add<Feature>Feature()` y
   `api.Map<Caso>();` en `Map<Feature>Feature()`. Una feature nueva añade una línea a cada bloque de `Program.cs`.
7. **UI**: en el code-behind, `[Inject] HttpClient Http` + `Http.GetForResultAsync<T>(url, Logger)`;
   si `result.IsFailed`, `_error = result.Errors[0].Message`; los errores por campo están en
   `((AppError)result.Errors[0]).FieldErrors`.
8. Añade la petición a `DjTracks.Api.http` y compila con `dotnet build DjTracks.slnx`.

Endpoints sin request (p. ej. `GET /api/playlists`) no necesitan validador. Todo parámetro cuyo tipo
termine en `Request` **debe** tener validador: si falta, la API falla al construir el endpoint.

## 5. Errores

`AppError(ErrorKind kind, string title, string detail, IDictionary<string, string[]>? fieldErrors = null)`
(Domain) es el único tipo de error. Se crea in situ, donde ocurre el fallo; los textos son en español
y orientados al usuario (`detail` es lo que se muestra).

| `ErrorKind` | HTTP | Uso |
|---|---|---|
| `Validation` | 400 | Regla de negocio por campo (con `fieldErrors`) |
| `NotFound` | 404 | Recurso que ya no existe (carpeta seleccionada) |
| `Conflict` | 409 | Estado previo incorrecto (ruta no configurada) |
| `Unavailable` | 503 | Almacenamiento o ficheros inaccesibles |
| `Unexpected` | 500 | Datos corruptos (M3U o JSON de marcas inválido) |

Los errores de formato no usan `AppError`: los devuelve `ValidationFilter` como 400
`ValidationProblem` (título «Revisa los datos enviados.», `detail` = primer mensaje, `errors` por campo).

Criterio de dónde va cada comprobación: **formato** → validador · **negocio y disco** →
handler/Infrastructure con `Result` · **imprevisto** → manejador integrado.

## 6. Logging

- Infrastructure registra los errores que traduce (p. ej. `M3uPlaylistStore`).
- El handler registra sus `catch` y avisos de negocio (`LogWarning` por tags ilegibles).
- La UI registra en `HttpClientResultExtensions` (respuesta no 2xx, red, JSON).
- Usa plantillas estructuradas (`{Year}`), nunca interpolación.

## 7. Registro de servicios

- Ciclo de vida: Infrastructure con estado compartido → `Singleton` (`TrackLibrary`, `PathSettings`);
  handlers → `Scoped`; validadores → `Singleton` (escaneo con `AddValidatorsFromAssemblyContaining<Program>`).
- UI: `AddHttpClient("Api")` + `AddScoped(sp => factory.CreateClient("Api"))` para inyectar `HttpClient`.
- Sin escaneo por reflexión para handlers ni endpoints: todo explícito y navegable.

## 8. Interfaz: Blazor Blueprint y tema

- Componentes estilados de Blazor Blueprint (`Bb*`, paquete `BlazorBlueprint.Components`) directamente
  en `DjTracks.UI`; sin proyecto de componentes propio ni primitivas salvo necesidad real.
  Iconos con `<LucideIcon Name="..." />` (`BlazorBlueprint.Icons.Lucide`).
- Registro en `Program.cs` con `AddBlazorBlueprintComponents()`.
  `MainLayout` contiene `<BbPortalHost />`, necesario para popovers, selects y paneles (`BbSheet`).
- Temas: `wwwroot/theme.css` contiene las variables shadcn de varios temas de tweakcn. "Light Green"
  es el predeterminado (`:root` claro y `.dark` oscuro); el resto usa `:root[data-app-theme="<id>"]`
  y `:root[data-app-theme="<id>"].dark`. `--radius` lleva `!important` porque el `ThemeService` de
  Blueprint lo escribe en línea en `<html>`. Orden en `App.razor`: `theme.css` → `blazorblueprint.css` →
  `app.css`, y el script `theme-init.js` de Blueprint en `<head>` para aplicar el modo antes de pintar.

  Las fuentes de los temas se cargan desde Google Fonts en `App.razor`.
- Selector de tema en Configuración: `AppThemes` (`Shared/AppThemes.cs`) lista los temas. La elección
  se guarda en la cookie `djt-theme` y `App.razor` la renderiza en el servidor como `data-app-theme`
  (así no hay parpadeo y la navegación mejorada de Blazor no borra el atributo). `Settings.razor.js`
  cambia el atributo y la cookie al momento.
- Modo claro/oscuro: `BbDarkModeToggle` en la cabecera. Se guarda en `localStorage` (`bb-theme`);
  sin preferencia guardada se sigue la del sistema.
- Añadir un tema: genera sus bloques en `theme.css` desde `https://tweakcn.com/r/themes/<id>`
  (variables `theme` + `light` en el bloque base, `dark` en el `.dark`), añádelo a `AppThemes.All`
  y, si usa una fuente nueva, al enlace de Google Fonts. No hay que tocar componentes.
- Estilos propios en `wwwroot/app.css` usando solo variables del tema (`--primary`, `--muted-foreground`,
  `--border`, `--card`…). Las utilidades de Blueprint llevan prefijo `bb:` y no hay Tailwind en el
  proyecto: no uses clases de Tailwind en el marcado propio; crea clases en `app.css`.
- Textos y `aria-label` en español: pasa las etiquetas de los componentes (`AriaLabel`, `Placeholder`,
  `ClearLabel`, `LightLabel`…) cuando su valor por defecto esté en inglés.
- Botones con solo icono: usa `IconButton` (`Components/Layout/IconButton.razor`), que envuelve `BbButton`
  en `BbTooltip` (`AsChild="true"`). `Label` es el tooltip corto de la acción; `AriaLabel` puede añadir el
  elemento afectado (por ejemplo el fichero). El tooltip aparece con hover y con foco de teclado.
- Altas y ediciones de un único campo (p. ej. nombre de playlist): modal `BbDialog` controlado con
  Cancelar/Aceptar. Cancelar o Escape no guardan; un error de la API se muestra dentro del modal.
- Documentación: servidor MCP de Blazor Blueprint configurado en `.mcp.json` (Visual Studio y Copilot).
  Se ejecuta con `npx` dentro de WSL (Ubuntu con Node mediante nvm). Con Node instalado en Windows
  se puede usar `"command": "npx", "args": ["-y", "@blazorblueprint/mcp@latest"]`.

## 9. Estadísticas de reproducción (F5.1)

`StatsFeature` registra el `StatisticsDbContext` de EF Core con el proveedor Npgsql y
el slice `Stats/RecordPlayback`; `POST /api/stats/plays` valida el contrato compartido
`PlaybackRecord` y guarda un evento en `playback_events`. La entidad conserva biblioteca,
ruta relativa, nombre de archivo, metadatos visibles y fecha UTC, con índices por fecha
y por biblioteca/ruta. Las migraciones viven en `Infrastructure/Stats/Migrations`.

El reproductor inferior acumula tiempo efectivo por pista: pausas conservan el acumulado,
los saltos no cuentan y el mismo evento se envía una sola vez al alcanzar 30 segundos.
No se registran pistas más cortas. Si PostgreSQL no está configurado o falla el guardado,
la reproducción continúa y la UI muestra el error. La migración se intenta en un
`BackgroundService` al arrancar; una conexión ausente o un fallo de PostgreSQL se registra
sin bloquear el inicio del reproductor.

La conexión se configura fuera del repositorio como `ConnectionStrings:Statistics`
en user-secrets o entorno. En Desarrollo el proyecto API usa el ID de secrets
`dj-tracks-api-local`. No se guarda la cadena de conexión en `appsettings`.
Como alternativa, `StatisticsDatabase:Host`, `Database`, `Username` y
`Password` configuran los cuatro componentes y Npgsql construye la cadena;
si se especifica uno, son obligatorios todos y sustituyen a la cadena anterior.
Una configuración parcial falla al iniciar sin mostrar credenciales. EF en
tiempo de diseño utiliza los mismos parámetros mediante variables de entorno.

El slice `Stats/TestStatisticsConnection` expone `GET /api/stats/connection`, sin
parámetros ni credenciales del cliente. Abre la conexión configurada en la API y lee
`__EFMigrationsHistory`, comparándolo con las migraciones incluidas en la aplicación.
Devuelve `StatisticsConnectionStatus` con identificadores de migraciones aplicadas y
pendientes; conexión ausente, inaccesible o historial sin permiso devuelven `AppError`
(503), sin detalles de conexión. Límite de espera de 10 segundos; nunca crea bases,
aplica migraciones ni inserta eventos. La comprobación no certifica permisos de escritura
ni detecta modificaciones manuales del esquema.

Configuración llama a este endpoint desde su code-behind con `GetForResultAsync`.
Su sección «Base de datos de estadísticas» tiene carga y resultado independientes del
configuración de rutas: conexión correcta sin pendientes, aviso con pendientes o error.
Se ejecuta únicamente al pulsar «Probar conexión» y nunca permite editar credenciales.

## 10. Dashboard de Inicio (F5.2)

`Stats/GetPlaybackStatistics` expone `GET /api/stats/dashboard?days=7|30`;
omitir `days` consulta todo el historial. FluentValidation rechaza otros valores.
El handler consulta `StatisticsDbContext` con `AsNoTracking`, captura una fecha de
corte UTC y aplica el intervalo inclusivo desde hace 7/30 días hasta ese instante.
Sin inicio, incluye todo lo anterior al corte. Las agregaciones y el límite de diez
se ejecutan en PostgreSQL, sin descargar el historial completo. Orden del ranking:
recuento descendente, fecha de última escucha descendente, biblioteca y ruta.
Los tags del ranking proceden del último evento del grupo; a igual fecha,
`EventId` desempata. Las últimas escuchas son eventos, no archivos únicos.
`PlaybackStatistics` incluye total, archivos distintos por biblioteca/ruta,
intervalo consultado, ranking y últimas diez. Sin cambios de esquema ni escritura.
Los fallos de conexión/esquema se devuelven como `AppError` (503), no estadísticas
vacías; el tiempo de consulta queda acotado mediante cancelación a diez segundos.

`Library/GetLibrarySummary` expone `GET /api/library/summary?library=Tracks|Sessions|Remember`.
Cada biblioteca se consulta de forma independiente, con request validado y errores
propios. Reutiliza el escaneo de referencias de `TrackLibrary` para las estructuras
de dos niveles de Tracks/Sessions y el de `RememberLibrary` para Cortas/Largas;
no lee tags, ondas ni archivos de tracklist. Cuenta MP3 válidos dentro de la
estructura, no carpetas de sesión ni archivos fuera de nivel.

`Playlists/GetPlaylistSummary` expone `GET /api/playlists/summary` y delega en
`M3uPlaylistStore.SummarizeAsync`. Usa su lector M3U y el bloqueo existentes,
sin regenerar automáticas ni ejecutar la conversión de JSON antiguos.
`ExecuteAsync` conserva la conversión por defecto para el resto de operaciones.
Un M3U inválido falla explícitamente; no se contabiliza parcialmente como correcto.
Este endpoint no cambia los M3U, pero el lateral conserva su consulta habitual
de playlists vivas de F4.4 al iniciarse el layout.

`Home.razor.cs` llama por HTTP con `GetForResultAsync`; consulta en paralelo las
tres bibliotecas, playlists y escuchas. Cada tarjeta conserva su error en vez de
mostrar cero. Sin PostgreSQL, los recuentos de ficheros siguen disponibles.
Cambiar el selector solo vuelve a consultar estadísticas; «Volver a cargar»
actualiza también los resúmenes. Sin timer ni acceso a disco desde la UI.
El marcado usa tarjetas/select Blueprint y listas adaptables al ancho disponible,
con fechas UTC explícitas y sin acciones nuevas sobre audio, cola o playlists.

## 11. Despliegue Docker en Ubuntu (F6.1)

`compose.yml` construye una imagen multietapa común .NET 10 y
`compose.ghcr.yml` usa la imagen publicada equivalente. Un único contenedor
`dj-tracks` ejecuta API, Blazor y React con Tini y un supervisor; si un proceso
termina inesperadamente, los demás se detienen y el contenedor falla.
Blazor escucha en 8080 y React en 8081, publicados en 5050 y 5051 por defecto.
La API escucha exclusivamente en `127.0.0.1:8082`; solo PostgreSQL está en
otro contenedor. Los dos puertos del host son configurables.
`dj-tracks_db` sigue usando PostgreSQL 17. El workflow
publica para `linux/amd64` el commit mergeado de cada PR y conserva versión,
revisión y resumen en los metadatos OCI. El mismo `release-info.json` se copia
en la imagen y lo leen ambos hosts UI localmente; las novedades se presentan
como texto. Sin metadatos de imagen, el desarrollo se identifica explícitamente.
El supervisor fija `ApiBaseUrl=http://127.0.0.1:8082/` en ambas interfaces;
solo `dj-tracks_db` se resuelve en la red Docker para la conexión de estadísticas.
La BD es nueva e independiente de la utilizada en desarrollo en el NAS.
La migración de F5.1 se aplica mediante el servicio de arranque existente;
Compose espera a que PostgreSQL esté disponible antes de iniciar `dj-tracks`.

El audio es la única petición de streaming ejecutada directamente por el
navegador; tags, carátulas, onda y tracklist se solicitan desde Blazor Server.
En Compose, `StreamingProxy:Enabled=true` activa YARP en UI, configurado con
las rutas GET `/api/streaming/{**path}` y `/rest/{**path}` hacia la API. `BottomPlayer` presenta
el `PathAndQuery` del audio como URL de mismo origen, conservando las URLs
internas de la cola y del resto de recursos. YARP transmite el cuerpo y las
cabeceras Range/Content-Range sin descargar el MP3 entero en memoria.
No se exponen endpoints de configuración o estadísticas a través del proxy.
Sin esta opción, Visual Studio conserva las URLs absolutas y los puertos
habituales, sin registrar rutas de proxy.

Los Dockerfiles que publican UI incluyen los componentes Razor al restaurar:
restaurar solo los `.csproj` antes de copiarlos puede omitir los recursos
internos de Blazor en .NET 10 y dejar una página sin interactividad.

La API incorpora FFmpeg/FFprobe del sistema y ejecuta como usuario `app`
(UID 1654), igual que UI. Los bind mounts del host se presentan como
`/music/Tracks`, `/music/Sessions`, `/music/Remember` (solo lectura) y
`/dj-tracks-data` (lectura/escritura para playlists, marcas y ondas).
No crea directorios de
origen si faltan: `create_host_path: false`. La cuenta necesita permisos de
lectura/recorrido y escritura en datos; las credenciales de montaje del NAS
pertenecen al host Ubuntu, no a las imágenes ni a la configuración de rutas.

Volúmenes nombrados, independientes del contenedor: `statistics` para datos
PostgreSQL y `ui-keys`
para las claves de Data Protection bajo `/home/app/.aspnet/DataProtection-Keys`.
Estas claves deben tratarse como privadas; no se cifran con un proveedor externo.
La cola sigue siendo memoria de circuito, no persiste al recrear UI.
`.dockerignore` excluye Git, salidas de compilación, `App_Data`, `dj-tracks-data`, configuración de
Desarrollo y archivos de entorno. `.env` no se versiona; `.env.example` no tiene
contraseña y Compose exige rellenarla. No se copian user-secrets al contenedor.
HTTP sin autenticación, exclusivamente en LAN/VPN; no publicar en Internet.
Arranque, permisos, compatibilidad de rutas M3U y checklist en `VALIDACIONES.md`.

## 12. Marcas de tracklist (F2.3)

`SessionMarkStore` guarda un JSON versionado por identificadores de MP3 (año,
carpeta y fichero) en `Paths:Data/session-marks`, independiente de
Sessions. Usa nombre derivado de SHA-256, bloqueo por proceso y escritura
atómica; un JSON inválido o un enlace no se sobrescribe.

Los endpoints `GET` y `PUT /api/library/sessions/marks` leen o actualizan una
marca mediante `Result`/`AppError`. Al guardar se vuelve a leer el TXT: solo
se permite un texto de línea único y presente. El texto exacto identifica la
marca; al reordenar se conserva, al cambiar o borrar la línea queda almacenada
sin asociar y se avisa. Los duplicados no se pueden usar hasta hacerlos únicos.
Sin borrar ni modificar el TXT. Un proceso de API por carpeta de marcas.

`SessionTracklistPanel` presenta las líneas sin interpretar HTML, lee marcas
por HTTP y usa el audio existente de la barra mediante JS para capturar el
tiempo o saltar sin alterar pausa/reproducción. La versión de reproducción
impide actuar sobre otro audio al cambiar de pista. Los controles de marca
son botones con icono y tooltip local sin interacción: CSS lo muestra con hover
o foco de teclado y lo oculta al deshabilitar o retirar el botón. No usa el
portal de `IconButton`, porque estas acciones modifican o eliminan sus filas.
El estado scoped del reproductor comparte solo marcas asociadas a líneas únicas
del TXT activo; al cambiar de audio se limpia y las respuestas atrasadas no
pueden publicar sobre otra sesión. `WaveformPlayer` dibuja controles verticales
accesibles sobre la onda según la duración real del audio y cada uno salta a
su tiempo sin cambiar el estado de reproducción. La onda conserva su seek normal
y serializa su inicialización para evitar cargas simultáneas. Sin un segundo
reproductor ni cambios de cola o estadísticas. Compose monta un único
`DJ_TRACKS_DATA_PATH` en `/dj-tracks-data`, con escritura para las tres
subcarpetas de datos.

## 13. Configuración de carpetas (revisión 15/11/2026)

`PathSettings` vive en Infrastructure: ya no es un contrato HTTP.
Solo se configuran `Paths:Tracks`, `Paths:Sessions`, `Paths:Remember` y
`Paths:Data`. De Data se derivan, sin opciones adicionales, `playlists`,
`session-marks` y `tracks-waves`. El nombre recomendado para la raíz del host
es `dj-tracks-data`; no se impone su ubicación.

La API registra `AddOptions<PathSettings>().BindConfiguration("Paths")`,
valida que las cuatro rutas sean absolutas con `ValidateOnStart` y expone
`IOptions<PathSettings>.Value` como singleton a los consumidores. No hay
proveedores propios, repositorio de ajustes, interfaces ni paquetes nuevos.
Handlers, stores e índice mantienen sus comprobaciones de acceso en ejecución
y `Result`/`AppError`; perder el NAS nunca equivale a una biblioteca vacía.

Antes de servir peticiones, `InitializeDataDirectories` comprueba que la raíz
Data existe y es accesible, crea las tres subcarpetas y verifica escritura con
temporales eliminados al cerrar. Un fallo detiene el arranque explícitamente.
No crea raíces de bibliotecas ni la de datos: evita inventar carpetas vacías
si falta un montaje. Una biblioteca desconectada no bloquea el arranque;
su consulta devuelve el error correspondiente. La caché no recrea la carpeta
de ondas durante una petición si ha desaparecido después de arrancar.

`WebApplication.CreateBuilder` ya incluye variables de entorno: `Paths__Data`
se interpreta como `Paths:Data` y prevalece sobre appsettings y user-secrets.
`appsettings.json` contiene solo las cuatro claves vacías a modo de esquema.
En Visual Studio se usan user-secrets con rutas Windows; no se carga `.env`.
Compose interpola las cuatro rutas del host de `.env` en bind mounts y pasa
a la API destinos internos fijos mediante `Paths__*`. No se copia ni lee
`.env` dentro del proceso. No se usa `env_file` para inyectar otras variables.

No hay recarga en caliente: reiniciar API en VS o recrear el contenedor con
`docker compose up -d dj-tracks`. El índice se construye de nuevo al arrancar.
Se retiran GET/PUT `/api/settings`, sus validadores y el formulario de rutas.
`/settings` conserva temas y diagnóstico PostgreSQL sin leer rutas por HTTP.
El viejo `App_Data/settings.json` se ignora, sin fallback ni borrado.

Persistencia Docker: `statistics` y `ui-keys` conservan sus nombres y datos.
El antiguo volumen `api-data` deja de montarse; no se elimina. El único bind
de datos guarda M3U, marcas y ondas. La migración es manual y con backup:
copiar M3U y JSON de marcas a sus subcarpetas, ajustar referencias relativas
de M3U manuales a su nueva ubicación y, opcionalmente, copiar ondas.
Las automáticas conservan filtros y reconstruyen referencias al consultarlas.

## 14. Subsonic (F6.2)

`Features/Subsonic` adapta bibliotecas, streaming y playlists mediante endpoints
y handlers existentes; los identificadores codifican biblioteca y segmentos
relativos, se validan y se resuelven bajo las raíces configuradas. No contienen
rutas absolutas; cambiar el nombre o ubicación cambia el ID. `getIndexes` presenta
las carpetas de primer nivel como artistas para acceder a sus directorios.
El índice se marca modificado en cada consulta; no se aprovecha `ifModifiedSince`.
Las playlists usan el store y el índice existentes: se refrescan las automáticas,
se incluyen fechas del M3U y un error de resolución no devuelve listas parciales.
Para `getPlaylists`, `PlaylistSnapshot` incluye las duraciones válidas de
`#EXTINF`; el handler solo resuelve los archivos cuya duración falta o es
desconocida/inválida. Así no abre todos los MP3 para listar el catálogo.
`WriteAsync` conserva en el diccionario de información del M3U los nuevos
`#EXTINF` que acaba de escribir, de modo que el snapshot de una automática
actualizada los incluye en esa misma llamada. No es una caché adicional.
Las duraciones se leen con cultura invariante, admiten fracciones y se convierten
a segundos enteros como las canciones Subsonic. El catálogo conserva el total
de referencias y los tiempos guardados en el M3U; no inventa duraciones ni
silencia errores cuando debe resolver una desconocida. `getPlaylist` sigue
resolviendo todos los MP3 de la playlist solicitada y devuelve sus tags actuales.

La autenticación Subsonic verifica `MD5(contraseña + salt)` con comparación
de tiempo constante. `Subsonic:Username` y `Subsonic:Password` son secretos de
la API; sin ambos, las operaciones autenticadas fallan cerradas. No se admiten
contraseñas `p` ni API keys. `getOpenSubsonicExtensions` es público y anuncia
una lista vacía. No protege la UI ni los endpoints `/api` preexistentes.
URLs y tokens pueden aparecer en clientes, proxies o logs; limitar LAN/VPN,
usar credenciales exclusivas y recomendar HTTPS. Los filtros de logs de hosting
y YARP reducen la exposición, pero no protegen logs externos.

`stream` y `download` entregan el MP3 original con Range; `stream` puede
transcodificar con FFmpeg a MP3, Opus, Ogg Vorbis o AAC. Una transcodificación
no admite rangos distintos de `bytes=0-` ni `timeOffset` distinto de cero.
Los endpoints de modificación y los no implementados responden con error
Subsonic. Los hijos de tipo canción incluyen `coverArt` con su identificador;
`getCoverArt` y `getCoverArt.view` autenticados reutilizan la lectura de la
imagen incrustada y devuelven sus bytes originales, sin redimensionar `size`.
Sin imagen o con un ID inexistente responden con error Subsonic. Los listados
web cargan miniaturas de forma diferida desde la UI, que consulta la API por
HTTP; no exponen al navegador la dirección interna de la API. El usuario ha
probado Tempus y Docker y ha comunicado que no ve playlists ni carátulas en
Tempus; posteriormente confirma que la corrección de carátulas funciona y
autoriza su merge. La corrección posterior del catálogo de playlists fue
aceptada globalmente por el usuario el 30/11/2026 con autorización de merge,
sin detalle de pruebas individuales ni de la versión del cliente.
Ver instrucciones concretas en `README.md`; no hay migración automática ni
formatos nuevos de persistencia.

## 15. UI alternativa React (F7.1)

`DjTracks.React` mantiene Blazor intacto. Es una SPA React/TypeScript estricto
con Vite, Tailwind CSS y primitivas shadcn sobre Radix; iconos Lucide y
navegación con React Router. No necesita SSR, Next.js ni servidor Node en
ejecución. No se han añadido casos de uso ni cambios en la API.

```text
src/DjTracks.React/
├─ Program.cs                         estáticos, fallback SPA, proxies y miniaturas
├─ DjTracks.React.csproj              restauración npm, build y publish
└─ ClientApp/src/
   ├─ App.tsx                         layout y rutas; reproductor fuera de Routes
   ├─ components/                     feedback, IconButton, MultiSelect, Artwork
   │  └─ ui/                          primitivas shadcn: button, dialog, sheet…
   ├─ lib/                            HTTP, contratos, URLs, formatos, useResource
   └─ features/
      ├─ library/                     páginas, tabla progresiva y filtros
      ├─ player/                      reducer, audio, onda, ficha, cola y marcas
      ├─ playlists/                   catálogo, diálogos, selector y detalle
      ├─ dashboard/                   resúmenes y estadísticas
      └─ settings/                    temas y diagnóstico PostgreSQL
```

### Estado y HTTP

El estado local vive en el componente que lo necesita. Solo se comparten por
contexto el reproductor, el catálogo/diálogos de playlists y el tema.
`playerReducer` contiene las transiciones de cola, recorrido aleatorio y bucles,
sin efectos ni llamadas de red. Las URLs canónicas de audio identifican archivos
y evitan duplicados entre listados y playlists. No hay Redux, event bus,
contenedores genéricos, capa de servicios por feature ni caché de consultas.

Los componentes llaman `request`/`send` de `lib/api.ts`: `fetch` contra rutas
del mismo origen, errores de red/JSON registrados y `ProblemDetails`
convertido en `ApiError`, incluyendo los errores de validación.
`useResource` cancela lecturas al cambiar URL/revisión o desmontar, y descarta
respuestas atrasadas. Cada pantalla conserva estados de carga, vacío y error;
no convierte un fallo en datos o contadores vacíos. Las escrituras muestran
errores en su formulario/pantalla y actualizan explícitamente el catálogo.
No hay polling, actualizaciones al recuperar foco ni reintentos invisibles.

Las tres bibliotecas comparten `LibraryTable`: todos los nombres primero,
metadatos en lotes de cuatro y miniaturas lazy independientes. La tabla se
remonta con cada consulta; se cancelan los lotes anteriores. La ficha obtiene
los tags activos pendientes aunque se abandone el listado y el reducer los
completa sin reiniciar el audio.

### Reproductor y persistencia

Un único `<audio>` permanece fuera del árbol de rutas. `usePlayback` sincroniza
sus eventos reales, volumen, mute, tiempos y errores. Cada selección tiene
una generación que protege cambios y finales atrasados. Los metadatos,
las playlists y las marcas no vuelven a asignar `src`. Las escuchas solo
se envían una vez por selección, con UUID, tras 30 segundos efectivos;
pausas conservan el acumulado, saltos no suman y un fallo de BD no para audio.

`readWaveform` consume NDJSON incremental con `ReadableStream`, conserva líneas
incompletas y cancela el lector al cambiar canción. `drawWaveform` dibuja
canvas con escala DPR, ResizeObserver, colores del tema y animación ligada
al audio; mantiene el RMS y realce fijo de Blazor, sin normalización por pista.
No se descarga/decodifica el MP3 para dibujar ni se necesitan wavesurfer,
Web Audio, music-metadata o ffmpeg.wasm. TagLibSharp, FFMpegCore, la caché y
las comprobaciones de rutas siguen exclusivamente en el backend.

TXT, marcas por texto exacto, duplicados/huérfanas y escrituras M3U usan los
endpoints existentes. Cargar una playlist resuelve primero toda la respuesta:
un error no incorpora un prefijo parcial a la cola. Las automáticas se
resuelven al abrir/recargar/cargar; su regeneración no modifica audio ni cola.
La cola es independiente por pestaña/UI y se pierde al recargar; datos
persistentes y estadísticas son los mismos que Blazor.

### Temas, host y desarrollo

Se importa directamente `DjTracks.UI/wwwroot/theme.css`, sin duplicar los
tokens. React aplica los mismos siete IDs, cookie `djt-theme` y clave
`bb-theme`; sin preferencia de modo sigue el sistema. `theme-init.ts` establece
el tema antes de montar React. No se sincronizan pestañas abiertas.
Tailwind se configura en `index.css`; las reglas propias del layout se mantienen
fuera de la capa base para que prevalezcan sobre utilidades, incluido el
ajuste de navegación y reproductor en pantallas estrechas.

El host sirve `ClientApp/dist`, también tras publicar, y aplica fallback a
`index.html` para rutas de la SPA. YARP transmite `/api/{**path}` con todos
los métodos y `/rest/{**path}` solo GET. Se enlazan las fuentes existentes
`ArtworkEndpoint` y `HttpClientResultExtensions` para miniaturas, sin duplicar
la transformación JSON → imagen ni introducir una dependencia de Blazor.
No accede a Infrastructure, carpetas de música ni credenciales de PostgreSQL.
El proxy completo es necesario para la SPA y **no añade autenticación**:
se mantiene la restricción LAN/VPN.

VS usa **DJ Tracks (Api + React)**: API `5247`, host `5051`.
Node 24+ debe estar en PATH al abrir VS. El build restaura con `npm ci` cuando
cambian manifiesto/lockfile o falta node_modules; después ejecuta
`npm run build`. Publish incluye únicamente los assets generados, no
node_modules ni las fuentes TypeScript. `BuildReact=false` está reservado a
una compilación previa del cliente, como el Dockerfile multietapa.
Vite opcional (`npm run dev`, puerto `5173`) conserva el mismo proxy mediante
el host. `npm run lint` y TypeScript estricto complementan la compilación .NET,
sin generar tests. Compose incluye React junto con Blazor en `dj-tracks`, sin sustituir
Blazor ni cambiar los montajes.
