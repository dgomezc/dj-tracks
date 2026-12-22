# DJ Tracks — Plan de desarrollo

Reproductor autoalojado de música electrónica (Tracks, Sessions, Remember). Se ejecuta y depura desde Visual Studio 2026. Docker se aborda al final.

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Frontend | Blazor Server interactivo (.NET 10, ya existente en `src/DjTracks.UI`) |
| UI alternativa (F7.1) | React + TypeScript estricto + Vite + Tailwind CSS + shadcn/Radix en `src/DjTracks.React/ClientApp`, con host ASP.NET/YARP. Mismas funciones y API; no sustituye Blazor ni añade lógica musical al navegador. Petición expresa del usuario para desarrollar toda la alternativa en una sola rama y preparar su PR. |
| UI | Blazor Blueprint (componentes `Bb*`), temas de tweakcn seleccionables en Configuración ("Light Green" por defecto) con modo claro y oscuro y selector; por defecto sigue la preferencia del sistema (sustituye a MudBlazor desde la migración posterior a F1.6) |
| Backend | ASP.NET Minimal API + Vertical Slices (`src/DjTracks.Api/Features/<Feature>`) |
| Proyectos | `Api`, `UI`, `React`, `Domain`, `Infrastructure` (en `DjTracks.slnx`) |
| Biblioteca musical | Sin BD: se lee del sistema de ficheros (carpetas = año/estilo) |
| Carga de listados web (30/11/2026) | Primero nombres y carpetas, sin abrir los MP3; después metadatos en segundo plano con hasta cuatro peticiones paralelas y carátulas diferidas independientes. Incluye filtros de Tracks; sin paginación ni cambios en el comportamiento de otros clientes. |
| Playlists | Un fichero M3U por playlist en la carpeta configurable, guardado automáticamente en cada cambio; legible por otros reproductores |
| PostgreSQL | Solo estadísticas (reproducciones). EF Core + Npgsql |
| Tags/carátula | TagLibSharp (lectura de tags y carátula incrustada) |
| Onda | FFMpegCore decodifica PCM por pipe; desde F4.2a calcula una envolvente RMS estéreo, transmite bloques terminados progresivamente y cachea el JSON final (versión 2), ahora bajo `Paths:Data/tracks-waves` (antes `App_Data/Waveforms`). El dibujo usa un realce suave fijo de niveles bajos/medios, sin normalización por canción; requiere FFmpeg disponible en la API. NAudio se comparó y se descartó por menor rendimiento |
| Autenticación | Ninguna (red local/VPN) |
| Playlists automáticos | Filtros y canciones en un único M3U desde F4.3. F4.4: resolución al abrir/recargar/cargar en cola contra un índice, refrescado con `FileSystemWatcher` + reescaneo horario (`BackgroundService`) por si la red no notifica cambios; no cambia sola la pantalla ni la cola existente |
| Audio | Endpoint con soporte de `Range` (seek) |
| Tests | No se generan; validación manual por fase |
| Rutas (revisión 15/11/2026) | Cuatro opciones `Paths:Tracks`, `Paths:Sessions`, `Paths:Remember` y `Paths:Data`; `.env` en Docker mediante Compose, user-secrets en Visual Studio. Raíz `dj-tracks-data` existente y escribible con subcarpetas creadas por la API: `playlists`, `session-marks`, `tracks-waves`. Sin edición en Configuración ni JSON de ajustes; reiniciar/recrear API para cambiar rutas. Sustituye el mecanismo original de F0.2 y las rutas independientes de playlists/marcas. |

## Convenciones de la biblioteca

- **Tracks**: `Año/Estilo/Artista - Título.mp3`. Estilos: `Day Instrumental`, `Day Vocal`, `Night Instrumental`, `Night Vocal`, `Technohouse`, `Tribal`. Estilo compuesto: grupo `Day`/`Night` + subestilo `Instrumental`/`Vocal`. (Se aceptará la errata `Night Intrumental` como alias.)
- **Sessions**: `Año\Nombre de sesión\Nombre.mp3`; la carpeta puede incluir fecha
  (`yyyy-MM-dd - Nombre`), pero no es obligatoria. Se ordenan por nombre descendente,
  sin inferir fechas para las carpetas sin fecha. Se admiten varios MP3 por carpeta.
  Tracklist junto al audio, con líneas `N. Artista - Track`: `Nombre.txt`,
  `Tracklist.txt`, `Tracklist - Nombre.txt` o `Nombre - Tracklist.txt`.
  `Nombre` puede ser el nombre base del MP3 o el nombre completo de la carpeta.
  La detección no distingue mayúsculas/minúsculas, tampoco en `.TXT`, y no busca
  en subcarpetas. Si coinciden varios TXT, se lee solo el primero del listado
  ordenado por nombre (ordinal sin distinguir mayúsculas; desempate ordinal).
  No se concatenan ni se solicita elegir: decisión del usuario del 28/10/2026
  («lo mejor es leer el primero que encuentre»). Otros TXT se ignoran.
- **Remember**: MP3 directamente bajo `Cortas\` y `Largas\` dentro de la raíz
  configurada de Remember, con esos nombres exactos. No hay año/estilo ni
  exploración recursiva. Se ignoran otros archivos, subcarpetas y enlaces.
- Filtros y playlists automáticos se basan en nombres de carpeta, no en tags.

Ejemplo válido de Sessions (los nombres de TXT son alternativas, no obligatorios):

```text
Sessions\
├── 2026\
│   ├── Nombre de la sesión\
│   │   ├── Nombre de la sesión.mp3
│   │   └── Nombre de la sesión.txt
│   └── Otra sesión\
│       ├── Otra sesión.mp3
│       └── Tracklist.txt
└── 2025\
    └── 2025-12-31 - Fin de año\
        ├── Fin de año.mp3
        └── Tracklist - Fin de año.txt
```

## Estructura de la API (vertical slices)

```
Features/
  Library/      (tracks, sessions, remember: listado y navegación)
  Streaming/    (audio, carátula, onda)
  Playlists/    (manuales y automáticos, guardados como m3u)
  Stats/
```
Cada slice agrupa endpoint, request/response y lógica. `Domain` contiene entidades/enums (Estilo, Track, Session, Playlist); `Infrastructure` contiene acceso a ficheros, TagLib, ffmpeg/NAudio, EF Core.

Flujo de cada llamada (guía completa y obligatoria en `ARQUITECTURA.md`; diseño detallado en `arquitectura/flujo-get-tracks.html`):

- **UI**: el code-behind de la página inyecta `HttpClient` y llama con `GetForResultAsync`/`PutForResultAsync` (`UI/Shared/HttpClientResultExtensions.cs`), que devuelven `Result<T>` con `AppError`. Sin clientes intermedios.
- **API**: `Program.cs` registra cada feature con `Add<Feature>Feature()` y la mapea con `Map<Feature>Feature()` dentro del grupo `/api`, que aplica `ValidationFilter` (FluentValidation) a todo parámetro `*Request`; si falta su validador, la API no arranca ese endpoint.
- **Slice**: `Features/<Feature>/<Caso>/<Caso>.Endpoint.cs` (request + mapeo; solo delega) y `<Caso>.Handler.cs` (lógica; devuelve `Result<T>` de FluentResults). Validadores en `<Feature>Validators.cs`.
- **Errores**: `AppError` + `ErrorKind` (Domain) creados donde ocurren; `ToHttpResult()` los traduce a HTTP. Los imprevistos los atiende el `UseExceptionHandler()` integrado (500 ProblemDetails).

## Fases

Cada fase termina en algo visible y probable en el navegador. Validación manual al final de cada una.
El estado de entrega y las checklists se mantienen en `VALIDACIONES.md`. Una implementación no se considera validada hasta la confirmación del usuario.

### Bloque 0 — Base
- **F0.1 Layout**: MudBlazor, tema oscuro (migrado después a Blazor Blueprint con modo claro/oscuro), layout con panel izquierdo (playlists, vacío), zona central, barra inferior de reproductor (vacía), pestañas Tracks / Sessions / Remember, Inicio y Configuración. UI llama a la API vía `HttpClient`. Perfiles de lanzamiento múltiples en VS (Api + UI).
  *Prueba*: navegar entre páginas, layout correcto.
- **F0.2 Configuración de rutas**: página Configuración que edita rutas (tracks, sessions, remember, playlists; la ruta raíz m3u se eliminó en F4.2) guardadas en un JSON de ajustes; validación de que existen.
  *Prueba*: guardar rutas y ver mensaje de validación.
  **Sustituida el 15/11/2026** por configuración de servidor (ver decisión
  «Rutas»): la página conserva temas y diagnóstico de PostgreSQL.

### Bloque 1 — Tracks
- **F1.1 Explorador de Tracks**: árbol/listado Año → Estilo → canciones (nombre de fichero, tags básicos).
  *Prueba*: navegar y ver el listado real.
- **F1.2 Filtros**: filtro compacto (desplegable) con multiselección de años, estilos/grupos y subestilos, con Day/Night y subestilos separables.
  *Prueba*: combinaciones de filtros devuelven lo esperado.
- **F1.3 Reproductor básico**: barra inferior con play/pausa, volumen, tiempo; reproducir al pulsar una canción (streaming con Range).
  *Prueba*: sonido y seek con barra simple.
- **F1.4 Onda**: FFMpegCore decodifica PCM por pipe y transmite progresivamente bloques de picos mientras genera la onda; el resultado final se cachea en JSON. La forma de onda interactiva permite buscar con clic o teclado y sigue el tiempo de reproducción. FFmpeg debe estar instalado o configurado para la API. Comparativa con NAudio completada: el generador por pipe fue más rápido en las muestras medidas.
  *Prueba*: onda visible, clic salta; probar con track y con mix de 1h+.
- **F1.5 Cola de reproducción**: añadir/quitar, anterior/siguiente, shuffle, bucle, panel de cola.
  Cola en memoria por sesión de la UI, sin archivos repetidos; avance
  automático al terminar, bucle de canción o de cola y recorrido aleatorio.
  *Prueba*: cada control por separado.
- **F1.6 Ficha de "ahora suena"**: carátula e información en la zona principal.
  Ficha sincronizada con la cola: título, artista, álbum, duración, fichero y
  año/estilo de las carpetas. Portada incrustada leída con TagLibSharp; ausencia
  de portada o tags indicada explícitamente, sin descargas de imágenes externas.
  *Prueba*: carátula y datos correctos.

### Bloque 2 — Sessions
- **F2.1 Listado y navegación de sesiones** (por año), añadir a cola.
  Navegación Año → carpeta de sesión → MP3 con tags básicos. Cola compartida con
  Tracks, sin duplicados; añadir no interrumpe el audio. Incluye streaming básico
  con Range para que las entradas se puedan reproducir desde la cola. Por petición
  expresa del usuario del 28/10/2026, incluye Play en el listado, onda progresiva
  con la misma caché de Tracks y carátula incrustada del MP3. No busca imágenes
  externas. El listado identifica los TXT compatibles, pero la lectura del
  contenido del tracklist sigue pendiente de F2.2.
- **F2.2 Tracklist** leído del `.txt` junto a la sesión e integrado con la reproducción.
  La reproducción con onda prevista inicialmente aquí se adelantó a F2.1 por
  petición expresa. «Ahora suena» muestra el nombre y texto del primer TXT compatible
  de la carpeta de la sesión activa, también al avanzar desde la cola y navegar.
  Conserva líneas, numeración y texto original, sin interpretar HTML ni exigir
  un formato de línea; no calcula tiempos ni permite saltar por canción (F2.3).
  Sin TXT, vacío o error se indican explícitamente; recargar tracklist no
  interrumpe el audio. Lectura UTF-8 (con/sin BOM) o Unicode con BOM, sin caché ni
  escritura de archivos; un TXT con codificación inválida pide guardarlo como UTF-8.
- **F2.3 (último, opcional) Marcas de inicio por canción**: marcar posición actual
  en una línea del tracklist, sustituirla o borrarla y pulsar la línea marcada
  para saltar sin cambiar reproducción/pausa. Decisiones del usuario del
  15/11/2026: JSON en una carpeta configurable de escritura independiente de
  Sessions; mantener la barra inferior como único reproductor. Las marcas se
  vinculan al texto exacto, sobreviven a la reordenación y se conservan si el
  texto desaparece; las líneas duplicadas no se pueden asociar y se avisa.
  Revisión del 15/11/2026: controles de marcas con iconos y tooltips que no
  bloquean la edición, y líneas verticales pulsables en la onda para saltar.

### Bloque 3 — Remember
- **F3.1 Remember**: selector Cortas/Largas, listado, reproducción y ficha del track.
  Cortas se abre inicialmente; ambas categorías muestran MP3 por nombre ascendente,
  tags y avisos individuales. Play y añadir a la cola compartida sin duplicados;
  streaming Range, onda progresiva/cacheada y portada incrustada como Tracks.
  Ficha y cola identifican Remember y su categoría, sin año/estilo ni tracklist.
  Vacíos y errores explícitos; sin playlists todavía.

### Bloque 4 — Playlists
- **F4.1 Manuales**: crear/borrar/renombrar, añadir y quitar canciones (botón en listados de Tracks y Remember), cargar en cola. Panel izquierdo.
  Gestión también en `/playlists` para pantallas sin panel lateral. Un JSON por
  playlist (`<id N minúsculo>.json`; sustituido por M3U en F4.2) en la ruta configurada, con nombre visible y
  referencias relativas a Tracks (año/estilo/fichero) o Remember (categoría/fichero),
  nunca Sessions, rutas absolutas ni URLs. Orden de incorporación y sin repetidos.
  Nombres de 1–120 caracteres, recortados y únicos sin distinguir mayúsculas;
  renombrar conserva ID y entradas. Borrar pide confirmación y solo elimina el JSON.
  Revisión del usuario (28/10/2026): crear y renombrar en ventana modal con
  Aceptar/Cancelar, y tooltip en todos los botones que solo muestran icono.
  Segunda revisión (28/10/2026): «Nueva playlist» (+) en la cabecera de la sección
  del panel izquierdo y lápiz para renombrar junto a cada nombre; en pantallas sin
  lateral se mantienen en `/playlists`. Cada canción de la playlist tiene
  Reproducir y Añadir a la cola, además de Quitar.
  Decisión del usuario del 28/10/2026: cargar **añade al final** de la cola, sin
  duplicados ni iniciar/interrumpir audio; no sustituye la cola. Resuelve tags
  actuales y reutiliza onda/portada de cada biblioteca. Si falta un MP3, muestra
  error sin modificar la cola; se puede quitar la referencia desde la playlist.
  Persisten tras recargar/reiniciar, a diferencia de la cola. Sin reordenación,
  exportación M3U ni playlists automáticos todavía.
- **F4.2 Playlists en M3U**: revisión del usuario (03/11/2026): sin botón de
  exportar y un único formato. Cada playlist manual se guarda **automáticamente**
  como `<nombre>.m3u` (UTF-8) en la carpeta de playlists al crear, renombrar,
  añadir, quitar o borrar; ya no hay JSON de playlists ni «Raíz M3U». Contiene
  `#EXTM3U`, `#PLAYLIST:<nombre>`, `#DJTRACKS-ID:<id>` y `#EXTINF` + ruta
  relativa a la carpeta de playlists (absoluta solo si está en otra unidad).
  Las playlists JSON de F4.1 se convierten a M3U automáticamente y se borra el
  JSON. Los M3U externos de la carpeta se listan si todas sus rutas son de
  Tracks o Remember. Escritura atómica; un M3U inválido no se sobrescribe.
- **F4.2a (extra) Rediseño del reproductor inferior**: intercalada antes de
  F4.3 por petición del usuario del 03/11/2026. Elegida la propuesta **B**:
  carátula, título, artista, estilo/categoría, año y tiempos a la izquierda;
  onda progresiva RMS estéreo con realce visual suave fijo, seek y posición actual en el centro; añadir a playlist,
  shuffle, anterior, play/pausa, siguiente, bucle y cola a la derecha.
  Volumen horizontal siempre visible debajo de los botones, porcentaje y mute
  que conserva el volumen al cambiar de canción. Sin controles nativos duplicados.
  Mantiene la ficha grande y el tracklist; conserva las restricciones de playlists
  (Tracks/Remember, no Sessions), la cola en memoria y los temas claro/oscuro.
  En pantallas estrechas redistribuye los tres bloques sin ocultar controles.
  BPM y tonalidad eran ilustrativos en la maqueta: no se inventan ni se amplían
  los tags en esta fase. Fallos de audio/autoplay explícitos; si falla la onda,
  muestra el error y una barra de seek alternativa sin detener el audio.
  La revisión de onda sustituye los máximos por energía media por tramo y también
  al agrupar barras según el ancho; no normaliza cada canción ni elimina graves.
  Para evitar que el RMS se vea demasiado pequeño, el dibujo realza los niveles
  bajos/medios mediante una curva fija acotada, sin recortar los niveles altos.
  Invalida las ondas de la versión anterior para regenerarlas al reproducir.
  *Prueba*: comparar con la propuesta B, reproducir las tres bibliotecas,
  buscar en la onda, probar controles/volumen/mute y revisar escritorio/móvil.
  No avanzar a F4.3 hasta validar e integrar esta fase.
- **F4.3 Automáticos**: modal "Generar playlist automático" desde el panel
  izquierdo y `/playlists` en pantallas sin lateral, con nombre, Año (multi),
  Estilo completo (multi) e Incluir Remember (Cortas y Largas).
  Decisiones confirmadas el 03/11/2026: OR dentro de cada campo, AND entre
  campos, sin selección = todos; Remember no usa año/estilo. Estilos completos,
  sin separar grupos/subestilos; `Night Intrumental` equivale a `Night Instrumental`.
  Todas las coincidencias, sin límite ni selección aleatoria. Orden estable:
  Tracks por año descendente, estilo y fichero ascendentes; después Remember
  Cortas y Largas por fichero. Sin Sessions.
  Filtros en comentario `#DJTRACKS-AUTO-V1:` dentro del propio M3U junto a las
  canciones, sin JSON adicional. Editar filtros y regenerar sustituye sus
  entradas conservando ID/nombre; no se permite añadir/quitar canciones a mano.
  Se puede renombrar, borrar, reproducir y cargar en cola con las mismas reglas
  de las manuales. Sin coincidencias se guarda vacía con sus filtros.
  En la entrega F4.3, abrir/recargar conservaba el snapshot; F4.4 lo sustituye
  por resolución viva contra un índice.
  No modifica la cola ni interrumpe el audio al crear o regenerar.
- **F4.4 Playlists vivos**: índice en memoria de referencias de Tracks/Remember,
  sin leer tags al escanear. `FileSystemWatcher` invalida y un `BackgroundService`
  agrupa eventos y reindexa; reescaneo horario de respaldo para redes sin avisos.
  Un error/overflow recrea la vigilancia. Cambiar rutas requiere reiniciar
  la API y reconstruye el índice al arrancar.
  Decisión del usuario del 03/11/2026: actualizar **al abrir o volver a cargar**,
  no mientras la playlist permanece abierta. Listar, abrir y cargar en cola
  resuelven filtros contra el índice y actualizan el M3U solo si cambian sus
  referencias; guardar filtros/regenerar fuerza un reescaneo inmediato.
  Mantiene filtros, ID, nombre y orden, sin duplicados. Un año desaparecido
  aporta cero coincidencias y conserva su filtro; una raíz inaccesible o una
  categoría Remember ausente da error sin vaciar ni guardar un resultado parcial.
  Cambiar raíces reconstruye las automáticas desde filtros, nunca reproduce sus
  rutas antiguas. Las manuales no se regeneran. La cola ya cargada y el audio
  no cambian al actualizar; cargar añade lo que falta con las reglas existentes.
  Sin polling de pantalla, BD ni cambios del reproductor.
  *Prueba*: con copias de MP3, añadir/borrar/renombrar y volver a abrir o pulsar
  «Volver a cargar playlists»: canciones y M3U reflejan el cambio; sin recargar
  la pantalla permanece estable, y recargar no altera el audio ni la cola.

### Bloque 5 — Estadísticas
- **F5.1 PostgreSQL y registro de reproducciones**: migración EF Core y conexión de desarrollo al NAS mediante user-secrets. Cada pista cuenta una sola vez al acumular 30 segundos efectivos de reproducción; pausar y reanudar conserva el progreso, los saltos no cuentan y no hay excepción para pistas más cortas.
  Configuración incluye «Probar conexión»: comprueba acceso a PostgreSQL y muestra
  migraciones aplicadas/pendientes mediante un endpoint de solo lectura, sin editar
  credenciales, aplicar migraciones ni generar reproducciones de prueba.
- **F5.2 Dashboard**: más reproducidas, últimas reproducidas, resumen de biblioteca y playlists.
  Inicio muestra un selector de últimos 7 días, 30 días (inicial) o todo el
  historial y hasta 10 entradas por lista, decisiones del 12/11/2026.
  El período es una ventana móvil UTC, no semanas/meses naturales, y solo
  afecta a las escuchas. «Más reproducidas» agrupa por biblioteca/ruta:
  número de escuchas descendente, última escucha descendente y biblioteca/ruta
  para desempatar. Muestra los últimos metadatos guardados de cada archivo.
  «Últimas» lista eventos individuales, pudiendo repetir un archivo.
  Fechas explícitas en UTC; no se eliminan del historial archivos retirados.
  Recuentos actuales de MP3 de Tracks, Sessions y Remember, sin leer tags;
  playlists M3U manuales/automáticas sin regenerarlas desde el endpoint de
  resumen. Errores independientes por origen, nunca ceros fingidos.
  Actualización al abrir Inicio o pulsar «Volver a cargar», sin polling,
  modificar la cola ni ampliar el registro de F5.1. Sin gráficas ni nuevas
  migraciones; no registra una escucha por cargar estadísticas.

### Bloque 6 — Cierre
- **F6.1 Docker**: imagen de aplicación con FFmpeg, Compose (`dj-tracks_db`, `dj-tracks`) y despliegue en Ubuntu Server.
  Decisiones confirmadas el 12/11/2026: PostgreSQL nuevo en contenedor, sin
  sustituir ni importar automáticamente la BD del NAS; una única URL pública
  para interfaz y audio. API/PostgreSQL quedan sin puertos publicados.
  La UI usa YARP para retransmitir GET de streaming al servicio interno;
  las demás llamadas HTTP siguen siendo de servidor a servidor.
  Mantiene Visual Studio sin proxy por defecto. Imágenes multietapa .NET 10,
  FFmpeg en API y ejecución API/UI sin root. Tres bibliotecas montadas en
  solo lectura, playlists y marcas en lectura/escritura y volúmenes persistentes para
  estadísticas y claves de protección de datos de Blazor. Desde la revisión
  de rutas, playlists, marcas y ondas comparten el bind mount `dj-tracks-data`.
  Despliegue HTTP solo en red local/VPN, sin añadir autenticación ni TLS.
  Alternativa GHCR preparada, pendiente de validación: una imagen linux/amd64
  con API, Blazor y React en un único contenedor supervisado; ambas UI publican
  sus puertos, API solo escucha en loopback y BD permanece separada;
  cada PR mergeado en develop incrementa PATCH y publica imagen, Release y
  comentario con su resumen obligatorio; ambas UI muestran versión y novedades
  de la imagen sin consultar GitHub. Recuperación manual por número de PR.
- **F6.2 (fase 2 del proyecto) Subsonic**: análisis de exponer API compatible para
  clientes Android. Decisiones del 15/11/2026 para una primera implementación:
  cliente [Tempus](https://github.com/eddyizm/tempus); exploración por carpetas
  de Tracks, Sessions y Remember, reproducción en línea y playlists manuales y
  automáticas de solo lectura. Sin estadísticas de reproducciones de Tempus.
  Decisión posterior del 24/11/2026: incluir el endpoint Subsonic `download`
  del MP3 original para clientes de otras plataformas. Tempus también puede
  guardar una descarga transcodificada mediante `stream`; el servidor no puede
  distinguirla de forma fiable de una reproducción. Acceso solo por LAN/VPN y credenciales Subsonic
  verificadas. Estas decisiones no implican compatibilidad completa con Tempus
  ni autorización para funciones adicionales.

  **Implementación aceptada con incidencias:** `ping`, `getMusicFolders`,
  `getIndexes`, `getMusicDirectory`, `getPlaylists`, `getPlaylist`, `stream`,
  `download` y descubrimiento de extensiones. Respuestas JSON/XML y operaciones
  no admitidas con error explícito. Los identificadores son relativos y estables
  mientras no se muevan o renombren los ficheros. La búsqueda y las vistas por
  artista/álbum quedan fuera del alcance; hay que observar las peticiones del
  cliente real. Las playlists automáticas mantienen la resolución viva de F4.4
  y no incluyen Sessions. En Compose YARP expone GET `/rest` junto al streaming,
  sin publicar toda la API.

  Tempus implementa el token Subsonic `MD5(contraseña + salt)`; verificarlo
  requiere que el servidor acceda al secreto, que debe configurarse fuera del
  repositorio. El token y salt en URL pueden filtrarse en logs y reutilizarse;
  HTTP no los protege. Usar contraseña exclusiva, proteger secretos y logs,
  limitar a LAN/VPN y considerar HTTPS; la autenticación Subsonic no protege la
  interfaz y API actuales. Véase [riesgos y autenticación OpenSubsonic](https://opensubsonic.github.io/docs/api-reference/).
  El análisis fue validado y se autorizó iniciar la implementación el 24/11/2026.
  El 26/11/2026 el usuario acepta la fase y autoriza el merge: indica que no
  ve playlists ni carátulas en Tempus y que lo demás funciona bien. Las
  carátulas web y Subsonic se abordan en una tarea separada, validada por el
  usuario con merge autorizado; la incidencia de playlists se aborda después.
  Revisión del 30/11/2026: el catálogo reutiliza las duraciones `#EXTINF` del
  M3U y solo resuelve archivos con duración desconocida; no lee todos los tags
  al listar playlists. El detalle conserva la resolución completa. Corrección
  comprobada con datos sintéticos y aceptada globalmente por el usuario el
  30/11/2026 («De momento todo Ok»), con autorización expresa de merge.
  No se detallan pruebas individuales ni la versión del cliente utilizado.
  Véase `VALIDACIONES.md` para el alcance y las limitaciones.

### Bloque 7 — UI alternativa

- **F7.1 React**: alternativa completa, por petición expresa del usuario,
  manteniendo Blazor. React/TypeScript/Vite, Tailwind y primitivas shadcn/Radix;
  componentes por feature, sin Next.js, Redux, servidor Node, SSR ni nuevos
  endpoints de negocio. Mismos contratos, datos y reglas de F0–F6:
  bibliotecas completas y metadatos progresivos, filtros, audio Range, cola,
  shuffle/bucles, carátulas, onda RMS, TXT y marcas, playlists manuales/vivas,
  dashboard, temas y diagnóstico PostgreSQL.
  La onda se dibuja en canvas desde el NDJSON de la API: no usa una librería
  que descargue/decodifique de nuevo el MP3 o cambie su escala. Tags, carátulas,
  FFmpeg y persistencia siguen en .NET. Cola en memoria por pestaña; ninguna
  sincronización en vivo entre las dos interfaces. M3U y marcas compartidos.
  Host .NET 10 en `5051`, proxy de `/api` completo y `/rest` GET, miniaturas
  compartidas con Blazor; mismo origen para audio y CRUD, sin añadir CORS.
  Perfil VS **DJ Tracks (Api + React)**; `npm run dev` opcional en `5173`.
  Build y publish integrados, Node 24+ solo para desarrollo/compilación.
  Compose incluye React y Blazor en el único contenedor de aplicación; se
  retiró el antiguo override `compose.react.yml`.
  **Estado:** aceptada y cerrada por petición del usuario del 30/11/2026,
  con autorización expresa de integración en `develop` mediante el PR #29.
  Aceptación global, sin desglose de pruebas manuales. Checklist,
  comprobaciones y limitaciones conservadas en `VALIDACIONES.md`.

## Aclaraciones confirmadas

1. Biblioteca de ~1000 mp3, crecimiento de 3-4 al mes: el índice en memoria es suficiente; no hace falta paginación ni BD para la biblioteca.
2. Los m3u usan rutas **relativas** a la carpeta de playlists (desde F4.2 no hay ruta raíz M3U aparte).
3. Los playlists manuales pueden mezclar Tracks y Remember.
4. Las sesiones no se pueden añadir a playlists manuales.
5. Desde el 15/11/2026 las rutas se configuran en el servidor, no en la UI;
   sustituye los campos de texto de la decisión del 26/10/2026. Data contiene
   exactamente `playlists`, `session-marks` y `tracks-waves` inicialmente;
   no se añaden carpetas o configuraciones especulativas.
6. Los filtros de Tracks son multiselección en los tres campos: por ejemplo, 2025 y 2026 simultáneamente. Se aplica OR dentro de cada campo y AND entre campos; sin selección en un campo se incluyen todos (aclaración del usuario del 26/10/2026).
7. Cargar una playlist manual añade sus canciones al final de la cola sin duplicados
   ni interrumpir el audio (decisión del usuario del 28/10/2026).
