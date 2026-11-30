# Validaciones manuales y continuidad

Este archivo guarda el estado de entrega para retomar el proyecto en otra sesión.
Las preferencias permanentes están en `../AGENTS.md` y las decisiones funcionales en `PLAN.md`.
Actualizar esta información en cada entrega, revisión o confirmación del usuario.
Consultar siempre el estado real de GitHub antes de actuar sobre un PR.

## Estado actual

- **Versionado automático y novedades: integrado; pendiente de validación.**
  PR [#32](https://github.com/dgomezc/dj-tracks/pull/32) hacia `develop`.
  El 30/11/2026 el usuario pide reunir API, Blazor y React en un único
  contenedor de aplicación; PostgreSQL permanece separado. La imagen `v1.0.0`
  publicada es anterior y no contiene esta corrección.
  La publicación se prepara por PR mergeado en `develop`; la comprobación de
  resumen solo será obligatoria si se configura la protección de la rama.
  La publicación real de `v1.0.1` tuvo un fallo parcial y se recuperó
  mediante el workflow manual. Queda pendiente la validación del usuario.
- **Nombre fijo y conexión PostgreSQL por campos: pendientes de integración.**
  PR [#33](https://github.com/dgomezc/dj-tracks/pull/33). La revisión
  renombra el servicio y contenedor de aplicación a `dj-tracks` y separa los
  cuatro campos de conexión; `v1.0.1` aún usa `app` y la cadena anterior.
  Se necesita una imagen posterior para este Compose; no se ha alterado la
  etiqueta publicada.
  Los dos modelos Compose se han validado con el nombre explícito y mantienen
  el volumen de estadísticas. Con PostgreSQL aislado se comprobó la conexión
  granular con contraseña especial, migración y diagnóstico, compatibilidad
  con la cadena anterior, prioridad de los campos, error seguro ante datos
  parciales y entorno Production. La validación en servidor queda pendiente.
- **Imagen única GHCR: publicada, pendiente de validación del usuario**: PR
  [#30](https://github.com/dgomezc/dj-tracks/pull/30) mergeado en `develop`.
  El 30/11/2026 el usuario pide «mezcla todo en la rama principal y finaliza
  las tareas»; se aclara el destino `develop` y el alcance GHCR. La
  imagen `v1.0.0` se ha publicado; la validación en Ubuntu sigue pendiente.
- **React por defecto en Compose GHCR: integrada y pendiente de validación**:
  el 30/11/2026 se solicita exponer también React; esta revisión inicia ambas
  interfaces con el Compose base; PR
  [#31](https://github.com/dgomezc/dj-tracks/pull/31) hacia `develop`.
  Mergeado en `develop` el 30/11/2026; no consta validación visual del usuario.
- **F7.1 UI alternativa React: aceptada y cerrada por petición del usuario**.
  Integración en `develop` mediante el PR
  [#29](https://github.com/dgomezc/dj-tracks/pull/29), desde
  `fase/f7-1-ui-react`, conservando Blazor.
  El 30/11/2026 el usuario indica «ok, mezcla todo en la rama principal y no
  dejes nada a medias y concluye tu trabajo.»: aceptación global y
  autorización expresa de merge y cierre, sin desglose de pruebas manuales.
  Se conservan la checklist, la evidencia y las limitaciones inferiores;
  no se atribuyen al usuario comprobaciones individuales no confirmadas.
- **Catálogo de playlists de Tempus: aceptado y merge autorizado**.
  Rama `fix/playlists-tempus`, desde `develop` con el PR #27 integrado;
  PR [#28](https://github.com/dgomezc/dj-tracks/pull/28) hacia `develop`.
  El catálogo Subsonic reutiliza las duraciones del M3U y
  solo lee tags cuando no están disponibles. El 30/11/2026 el usuario confirma
  «De momento todo Ok, mezcla los cambios y dime los siguientes pasos.».
  Aceptación global y autorización expresa de merge, sin desglose de pruebas.
  El agente no ha ejecutado Tempus ni confirmado la causa concreta original.
- **Corrección de listados completos y carga progresiva: validadas e integradas**.
  Las tablas de Tracks, Sessions y Remember muestran todos los MP3 recibidos,
  sin limitarse a los cinco primeros. Incluye los resultados filtrados de Tracks.
  Rama `fix/listados-completos`; PR
  [#27](https://github.com/dgomezc/dj-tracks/pull/27) hacia `develop`.
  Revisión del 30/11/2026 a petición del usuario: nombres/carpetas primero y
  carga posterior de metadatos en paralelo y carátulas diferidas.
  El 30/11/2026 el usuario confirma «Todo está validado, continua».
  Aceptación global, sin atribuir resultados individuales a cada comprobación.
  El mismo día autoriza «Hacer merge en develop y continuar con las playlists
  de Tempus». PR comprobado mergeado a las 16:34:08 UTC, commit `fad8bf2`.
- **Carátulas web y Subsonic: validadas y merge autorizado**:
  rama `dgomezc-caratulas-web-subsonic`, desde `develop` con el merge
  `dceec4b2`. PR [#26](https://github.com/dgomezc/dj-tracks/pull/26)
  hacia `develop`. El 26/11/2026 el usuario confirma «Funciona todo» y
  autoriza el merge; no detalla los resultados de cada comprobación. La
  incidencia de playlists en Tempus se abordó después en el PR #28,
  aceptado globalmente el 30/11/2026 con autorización de merge.
- **F6.2: aceptada con incidencias conocidas y mergeada**:
  rama `fase/f6-2-subsonic`, desde `develop`; PR
  [#24](https://github.com/dgomezc/dj-tracks/pull/24) hacia `develop`.
  El 26/11/2026 el usuario comunica que no ve playlists ni carátulas en
  Tempus; indica que lo demás funciona bien, da por finalizada la fase y
  autoriza el merge. Pide las carátulas de Tracks, Sessions y Remember en
  los listados web y en Subsonic como tarea separada. La incidencia de
  playlists se abordó después en el PR #28; el usuario acepta esa revisión
  el 30/11/2026 y autoriza el merge, sin detallar sus comprobaciones.
- **Revisión de rutas integrada y validada globalmente por el usuario**:
  rama `dgomezc-configuracion-de-carpetas`, desde `develop` con F2.3 integrada.
  PR [#25](https://github.com/dgomezc/dj-tracks/pull/25) mergeado en
  `develop`; incluida en la confirmación global del 30/11/2026
  («Todo está validado, continua»), sin detalle de pruebas individuales.
  Estructura confirmada el 15/11/2026: `dj-tracks-data` contiene
  `playlists`, `session-marks` y `tracks-waves`; Tracks, Sessions y Remember
  se configuran por separado. Sin formulario de rutas ni JSON de ajustes.
- F2.3: PR [#23](https://github.com/dgomezc/dj-tracks/pull/23) comprobado
  **mergeado** el 15/11/2026 a las 10:23:16 UTC. Las notas históricas
  inferiores conservan la evidencia y no sustituyen este estado.

## Imagen única GHCR: publicación y despliegue

**Requisitos y pasos:** integrar esta revisión, esperar una imagen posterior
a `v1.0.1` y seguir `docs/DESPLIEGUE-GHCR.md`. En
Ubuntu amd64 con Docker/Compose, obtener `compose.ghcr.yml` y `.env.example`
de esa misma etiqueta; preparar `.env`,
cuatro carpetas existentes y permisos UID 1654. Arrancar con
`docker compose -f compose.ghcr.yml up -d` y abrir
`http://IP_DEL_SERVIDOR:5050` y `http://IP_DEL_SERVIDOR:5051` desde LAN/VPN.

**Pendiente del usuario:**

- [ ] Tras integrar el workflow, configurar la protección de `develop` para
  exigir «Resumen de cambios». Un PR con sección ausente o vacía debe fallar;
  al corregirlo, el check debe pasar. No se ha configurado la protección.
- [ ] Al mergear un PR con resumen, comprobar siguiente PATCH, Actions,
  imagen `linux/amd64`, etiqueta, Release, comentario y mismo texto/revisión
  en metadatos y en «Acerca de / Novedades» de ambas UI.
- [ ] Reejecutar la publicación por número de PR: conserva versión y resumen,
  no sobrescribe la imagen ni duplica el comentario. Probar un fallo parcial
  controlado antes de la publicación y confirmar la recuperación.
- [ ] Compose sin fuentes: `dj-tracks_db` saludable y un único contenedor `dj-tracks` activo;
  puertos 5050 y 5051 publicados, API/BD sin puertos del host. Comprobar que
  `dj-tracks` usa UID 1654 y que la API no acepta conexiones de otro contenedor.
- [ ] Configurar `POSTGRES_HOST`, `POSTGRES_DB`, `POSTGRES_USER` y
  `POSTGRES_PASSWORD`, conservar los valores de la base existente y comprobar
  desde ambas interfaces que «Probar conexión» indica migraciones aplicadas.
- [ ] En ambas UI comprobar bibliotecas, carátulas, interactividad, audio,
  seek y Subsonic; React comparte API y datos con Blazor.
- [ ] Estadísticas y Configuración → Probar conexión funcionan; playlists,
  marcas, caché de ondas y claves persisten al recrear contenedores.
- [ ] Tempus conecta por URL de UI; comprobar audio, carátulas y playlists.
- [ ] Tras hacer copias restaurables, actualizar por digest y repetir las
  comprobaciones; ensayar rollback con datos compatibles en un entorno de
  prueba. Cambiar la imagen no revierte migraciones ni datos.

**Comprobaciones locales de la automatización:** compilación completa de
`DjTracks.slnx` con Node 24, lint de React e imagen Docker correctos. Compose
expone únicamente 5050 y 5051 por defecto. Con metadatos sintéticos se
comprobó el contenido escapado de Blazor y el JSON local de React, sin validar
visualmente la SPA. Simulaciones aisladas comprobaron resumen obligatorio,
fallo parcial, reintento sin reconstruir, resumen congelado y recuperación
de imagen ausente. No sustituyen una ejecución real de Actions ni comprueban
el registro o publicación reales de esta revisión.

**Revisión del contenedor único:** repetir todas las comprobaciones anteriores
de interfaz y persistencia con la imagen publicada, pues cambia la topología.
Son nuevas las verificaciones de un único contenedor `app`, aislamiento de la
API, parada y reinicio ante fallo. La imagen publicada `v1.0.0` no se modificó.
El agente compiló `dotnet build DjTracks.slnx` sin errores, construyó la imagen
local y validó ambos Compose. Con PostgreSQL y datos sintéticos aislados
comprobó `app` único como UID 1654, los puertos publicados, bloqueo de la API
desde otro contenedor, HTML/recursos y metadatos de ambas UI, API vía React,
audio Range y ping Subsonic por ambas UI. También verificó `docker run`,
metadatos con HTML escapado, conflictos de puertos por variables globales,
parada limpia, fallo del contenedor al terminar cada uno de los tres procesos
y reinicio automático con `restart: unless-stopped`.
Tras renombrar el servicio PostgreSQL a `dj-tracks_db`, ambos Compose se
validaron de nuevo y se comprobó su resolución DNS y conexión autenticada
desde otro contenedor, con base efímera y sin modificar volúmenes existentes.
No se ha probado visualmente ni desplegado en Ubuntu.

**Comprobaciones de la revisión original:** `dotnet build DjTracks.slnx` correcto con Node
24 aislado; npm avisó de que ESLint 9 ya no tiene soporte. Ambos modelos
Compose son válidos y la imagen común `linux/amd64` se construyó localmente.
En Docker Desktop, con datos sintéticos aislados, PostgreSQL estaba saludable
y API, Blazor y React arrancaron. Se comprobaron HTML y recursos de ambas UI,
consulta de API desde React, audio Range 206 y ping Subsonic autenticado a
través de ambas UI, y UID 1654 en React. No se ha comprobado interactividad
visual, publicación en GitHub, descarga GHCR ni despliegue en Ubuntu.

**Comprobaciones de esta revisión:** `dotnet build DjTracks.slnx
-p:BuildReact=false` correcto con SPA previamente compilada; Compose comprobado
con puertos por defecto 5050/5051 y personalizados, sin puertos de API/BD.
En Docker Desktop, con datos sintéticos aislados y el Compose base: DB
saludable, API y ambas UI activas como UID 1654; HTML y recursos de ambas UI,
consulta de API desde React, audio Range 206 y ping Subsonic autenticado a
través de ambas UI. No se ha comprobado interactividad visual, publicación en
GitHub, descarga GHCR ni despliegue en Ubuntu en esa prueba local.

**Publicación del 30/11/2026:** `v1.0.0` corresponde al merge
`8a4279c72714e8ebc808e7ff85dfc9c2224ec9c2`. La
[ejecución de Actions](https://github.com/dgomezc/dj-tracks/actions/runs/46482598543)
terminó correctamente; informó de la obsolescencia de Node 20 en
`actions/checkout@v4`, ejecutada por GitHub con Node 24. La imagen
`ghcr.io/dgomezc/dj-tracks:v1.0.0` se descargó anónimamente con configuración
Docker vacía; es `linux/amd64` y contiene la revisión anterior en su metadata.
Digest: `sha256:b03fca352a1754a1b121524aac9b36e662f4e83154b652fdd64f3493b756c34a`.
No se ha comprobado el ajuste exacto de visibilidad en la UI: la consulta
autenticada de metadatos carecía de `read:packages`. La descarga anónima sí
funcionó. No se ha desplegado en Ubuntu ni validado visualmente.
## F7.1 UI alternativa React

**Estado:** aceptada y cerrada por petición del usuario del 30/11/2026, con
autorización expresa de integración en `develop` mediante el PR #29.
La aceptación es global, sin resultados individuales de pruebas manuales.
La implementación conserva Blazor; las colas son independientes por pestaña/UI,
pero playlists, marcas, caché de ondas y estadísticas se comparten mediante
la API existente.

**Arranque:** Visual Studio 2026, .NET 10, Node.js 24 LTS o posterior en
`PATH` al abrir VS, y FFmpeg en la API (`PATH` o `Waveform:BinaryFolder`).
Configurar en user-secrets de **DjTracks.Api** las cuatro rutas absolutas
`Paths:Tracks`, `Paths:Sessions`, `Paths:Remember`, `Paths:Data`;
Data debe existir y permitir escritura. Para estadísticas, configurar
`ConnectionStrings:Statistics`; no es necesaria para escuchar.
Seleccionar **DJ Tracks (Api + React)** y F5: API
`http://localhost:5247`, React `http://localhost:5051`.
El perfil **DJ Tracks (Api + UI)** sigue ofreciendo Blazor en
`http://localhost:5050`. No arrancar dos instancias de la API en el mismo puerto.
Para comparar simultáneamente, mantener una API e iniciar ambos hosts UI.
Preparar **copias** de MP3 con/sin tags y portada, un MP3 dañado, más de cinco
archivos por listado y una sesión con TXT, líneas duplicadas y líneas vacías.
Usar copia de Data para no alterar playlists ni marcas reales.

**Checklist de la entrega** (también en el PR): aceptada globalmente por el
usuario el 30/11/2026. Las casillas conservan las comprobaciones propuestas,
sin atribuir resultados individuales que el usuario no ha detallado.

- [ ] **Bibliotecas:** recorrer Tracks y sus filtros, Sessions y Remember
  Cortas/Largas con más de cinco MP3: aparecen todos; nombres primero,
  después tags y miniaturas. Cambiar rápido/recargar no mezcla resultados;
  vacíos, tags/portada ausentes y MP3 dañado muestran su estado.
- [ ] **Audio y onda:** reproducir las tres bibliotecas, pausar, navegar,
  ajustar volumen/mute y buscar con clic/teclado: un solo audio continuo,
  ficha correcta y onda progresiva/cacheada. Probar también un mix de más
  de una hora; un fallo de onda permite buscar sin parar el audio.
- [ ] **Cola:** añadir repetidos, anterior/siguiente, quitar activa, vaciar,
  shuffle, bucle de canción/cola y fin natural: sin duplicados y con el
  recorrido esperado. Recargar la pestaña vacía la cola.
- [ ] **Sesiones:** leer TXT literal, crear/sustituir/borrar marcas y pulsar
  línea/marca en onda: salta sin cambiar pausa. Reordenar/retirar/restaurar
  líneas en una copia del TXT y recargar: conserva marcas; avisa de
  duplicadas/huérfanas. Sessions no se añade a playlists.
- [ ] **Playlists:** crear/renombrar/cancelar/borrar, añadir/quitar Tracks y
  Remember, reproducir/cargar y editar filtros/regenerar automáticas:
  mismas reglas y archivos que Blazor. Un archivo ausente no añade una
  cola parcial; cambios externos solo aparecen al abrir/recargar/cargar.
- [ ] **Estadísticas:** escuchar 30 s efectivos, intercalando pausa y saltos:
  un evento por selección, sin sumar saltos. Revisar 7/30 días/todo y
  «Probar conexión»; sin PostgreSQL hay error explícito y el audio y los
  recuentos de biblioteca siguen funcionando.
- [ ] **Aspecto:** probar siete temas, claro/oscuro/sistema, teclado,
  diálogos/tooltips y móvil: persisten preferencias; controles accesibles
  y visibles. Sin lateral, gestionar playlists desde su página.
- [ ] **Integración:** abrir una URL profunda de React, reiniciar y comparar
  datos con Blazor. En el Compose actual ambos se ejecutan en `dj-tracks`: React en
  `5051`, Blazor en `5050`, mismos datos, sin publicar API/BD. Solo LAN/VPN.

**Comprobaciones del agente con datos sintéticos aislados:**

- `dotnet build DjTracks.slnx`: correcto, sin errores ni advertencias.
  `npm run build` y `npm run lint`: correctos. No se han generado tests.
- API/host y PostgreSQL temporales, sin bibliotecas ni BD del usuario.
  Navegador: 9 Tracks, 8 Sessions, 15 Remember Cortas y 3 Largas;
  tags y carátula de 160×160, MP3 sin tags/imagen y archivo corrupto con
  aviso individual. Audio real, HTTP 206 Range y onda terminada.
- Respuestas de tags retenidas en navegador: las 15 filas aparecen antes
  de completarse, con máximo cuatro lecturas simultáneas; las carátulas
  pueden llegar antes. Cambio a Largas sin filas/tags anteriores.
  Reproducción pendiente seguida de navegación: ficha completada sin
  cambiar elemento de audio, URL, generación, pausa ni posición.
- Cola sin duplicados; navegación sin cambiar el audio. Fin natural con
  bucle de canción reinicia con nueva generación. Shuffle, anterior/siguiente,
  mute conservado al cambiar pista y vaciado de cola comprobados.
- TXT literal, duplicados deshabilitados, guardar/sustituir/borrar marca,
  salto a 12 s conservando pausa y marca visible en onda. Al retirar
  una línea del TXT de prueba, aparece aviso de huérfana y no su marcador.
- Creación manual, alta repetida sin duplicado; automática de 10 entradas,
  edición a 9 mediante multiselección y recarga a 10 tras incorporar otro
  MP3 sintético: no cambia audio ni cola.
  Con la segunda referencia de una manual temporalmente ausente, cargar
  devuelve un error y conserva la cola vacía; al restaurarla puede cargarse.
  Quitar la pista activa selecciona la siguiente. Filtro 2025 + Night +
  Vocal: una coincidencia, incluido un nombre con `&` y tilde.
- Registro real de una escucha tras 30 s; seguía siendo un único evento
  tras pausas, selección de otras pistas breves, saltos al final y bucle.
  Tras detener exclusivamente el PostgreSQL temporal, otra escucha muestra
  el fallo de guardado y el audio sigue reproduciéndose (52 s). Inicio conserva
  los cuatro recuentos y muestra el error de estadísticas; «Probar conexión»
  devuelve su error explícito.
- Inspección visual en Edge de escritorio y móvil; medición a
  390/760/960/1100/1440 px, sin desbordamiento horizontal de la página y
  con controles del reproductor dentro del viewport. Siete temas aplican
  sus tokens/cookie y el modo claro persiste al recargar.
- Imagen Docker React construida con Node 24/.NET 10, ejecución sin root,
  navegación profunda, assets y proxy consultados contra la API de prueba.
  Compose base + override valida su configuración. No se ha desplegado
  el conjunto completo en el Ubuntu/NAS del usuario.
  Comprobada también la estructura de los dos perfiles de lanzamiento
  y sus proyectos; no se ha pulsado F5 dentro de Visual Studio.

**Limitaciones y comprobaciones pendientes:** no se han usado música real,
mezclas de una hora, el almacenamiento de red del usuario ni dispositivos
móviles físicos. La inspección responsive en navegador no sustituye esas
pruebas. No se ha comprobado Tempus de nuevo: los endpoints Subsonic y la UI
Blazor no se han modificado. No hay sincronización de colas ni actualización
en vivo entre interfaces. No hay autenticación/TLS nuevos; React necesita
exponer por su host las operaciones `/api` de lectura y escritura.

## Corrección de listados completos

**Requisitos:** Visual Studio 2026, .NET 10 y perfil **DJ Tracks (Api + UI)**;
API `http://localhost:5247` y UI `http://localhost:5050`. Configurar las cuatro
rutas `Paths:*` de la API como indica `README.md`. Preparar carpetas de prueba
con más de cinco MP3 y otras con cinco o menos, sin modificar la biblioteca real.

**Checklist de la entrega:** aceptada globalmente el 30/11/2026.
Las casillas conservan las comprobaciones propuestas, sin atribuir al usuario
un resultado individual que no ha detallado.

- [ ] En Tracks, abrir un año y un estilo con más de cinco MP3: aparecen todos
  los ficheros indicados por el contador, incluido el último. Repetir con filtros.
- [ ] En Sessions, abrir una carpeta con más de cinco MP3: aparecen todos los
  archivos indicados por el contador, incluido el último.
- [ ] En Remember, revisar Cortas y Largas con más de cinco MP3: aparecen todos
  los archivos indicados por el contador. Cambiar entre categorías de tamaños
  diferentes y volver a cargar mantiene el listado completo.
- [ ] Comprobar carpetas vacías y con cinco o menos MP3; reproducir y añadir a
  la cola una canción posterior a la quinta y comprobar su carátula.

**Comprobaciones del agente:** solución compilada sin errores ni advertencias.
Con API/UI aisladas y MP3 sintéticos, navegador con 9 Tracks (también con
filtros), 8 Sessions y 120 Remember; comprobadas una sesión vacía, una categoría
con 3 MP3, el cambio de categoría y añadir a la cola una canción posterior a
la quinta. No se comprobó la reproducción ni la carátula con música real.

### Revisión: carga progresiva (30/11/2026)

**Requisitos:** mismo perfil y rutas de la sección anterior; MP3 con tags y
carátula, otros sin ellos y una copia de un MP3 dañado. Para apreciar la carga,
usar una carpeta numerosa o almacenamiento lento; no alterar los originales.

**Checklist de la revisión:** incluida en la aceptación global del 30/11/2026,
sin desglose de resultados individuales.

- [ ] Abrir Tracks, una sesión y ambas categorías Remember: aparecen primero
  todos los nombres; las columnas indican «Cargando…» hasta recibir los tags.
  Título, artista, álbum y duración se completan sin pulsar recargar; las
  carátulas aparecen independientemente y al desplazarse por el listado.
- [ ] Aplicar filtros en Tracks y comprobar todas las coincidencias, también
  las posteriores a la quinta. La lectura de tags no bloquea la navegación.
- [ ] Mientras cargan los tags, cambiar de carpeta/categoría, aplicar otros
  filtros o recargar: no aparecen tags ni carátulas de la selección anterior.
- [ ] Reproducir o encolar antes de terminar la carga, y navegar a otra página:
  no se interrumpe el audio y «Ahora suena» completa sus tags. Avanzar desde
  la cola conserva la identidad y los datos de cada archivo.
- [ ] Sin tags, aparece «Sin datos» tras la lectura; sin imagen, el indicador
  de carátula. Un MP3 dañado o retirado muestra aviso individual sin ocultar
  el resto del listado; volver a cargar permite reintentarlo.

**Comprobaciones del agente (30/11/2026):**

- `dotnet build DjTracks.slnx --no-restore`: correcto, sin errores ni
  advertencias. API/UI aisladas con MP3 sintéticos, sin bibliotecas reales.
- HTML inicial con los 13 nombres de Remember y sin solicitar metadatos ni
  miniaturas durante prerender. Con respuestas retenidas, el navegador muestra
  todos los nombres y «Cargando…»; se observaron cuatro peticiones de tags
  simultáneas. Las imágenes pueden completarse sin liberar los tags.
- Lectura ligera de Tracks, sus filtros y Sessions: 12 archivos pendientes
  en cada caso. Navegador: 12 filas completas con tags en las tres vistas,
  incluida la última. API: sesión vacía sin archivos.
- Un MP3 bloqueado en exclusiva sigue apareciendo sin aviso en el listado
  ligero; el listado completo sí informa de que no puede leerlo. Esto
  comprueba que la primera fase no abre el contenido del MP3.
- Cambio de Cortas a Largas con tags retenidos: no aparecen filas ni tags de
  la categoría anterior al liberar las respuestas. Un archivo corrupto
  muestra su aviso individual; un MP3 sin tags termina en «Sin datos» y uno
  sin imagen conserva su indicador.
- Canción encolada antes de recibir los tags y reproducida tras abandonar su
  listado: «Ahora suena» obtiene los metadatos por separado. Reproducción
  iniciada con tags retenidos: al liberarlos se conserva el mismo elemento
  de audio, URL, pausa y posición fijada en cinco segundos; la ficha se actualiza.
- Endpoint individual: tags de las tres bibliotecas, valores Year/Style
  normalizados, nombre con traversal y sesión incompleta rechazados (400),
  archivo inexistente (404). Las llamadas sin `includeMetadata=false`
  conservan los metadatos completos.

**Limitaciones:** no se ha medido el rendimiento con la música ni el
almacenamiento de red del usuario. La enumeración de nombres aún depende del
acceso al sistema de archivos. La aceptación global del usuario no aporta
mediciones de rendimiento ni detalles del almacenamiento utilizado.

## Revisión: catálogo de playlists de Tempus (30/11/2026)

**Estado:** aceptada globalmente por el usuario y merge autorizado el 30/11/2026:
«De momento todo Ok, mezcla los cambios y dime los siguientes pasos.».
No se atribuyen al usuario pruebas individuales ni una versión concreta del cliente.

**Diagnóstico reproducido:** el listado web devuelve dos playlists mientras
`getPlaylists` falla todo el catálogo si alguna referencia tiene un MP3 ausente,
corrupto o bloqueado. Antes se resolvían todos los archivos y se leían todos sus
tags incluso para listar nombres de playlists. El cliente
[Tempus v4.33.0](https://github.com/eddyizm/tempus/blob/v4.33.0/app/src/main/java/com/eddyizm/tempus/repository/PlaylistRepository.java)
llama a ese endpoint, sin presentar los fallos de esa llamada en su catálogo.
Su [configuración HTTP](https://github.com/eddyizm/tempus/blob/v4.33.0/app/src/main/java/com/eddyizm/tempus/subsonic/RetrofitClient.kt)
usa 30 segundos de espera de lectura. No se conoce la versión instalada por el
usuario ni se han visto sus respuestas reales: no se atribuye una causa definitiva.

**Cambio:** las duraciones válidas de `#EXTINF` forman parte del snapshot
existente del M3U. `getPlaylists` las suma sin abrir esos MP3; conserva nombres,
ID, propietario, fechas, número de canciones y solo lectura. Si falta duración
o es desconocida/inválida, resuelve únicamente esas referencias, sin inventar
ceros ni omitir playlists. `getPlaylist` sigue resolviendo todos los archivos
de la playlist solicitada y devuelve un error explícito si no puede hacerlo.
Las automáticas conservan la actualización viva y las nuevas duraciones al
incorporar archivos. No hay caché nueva, formato nuevo ni cambios en el cliente.

**Arranque:** Visual Studio 2026, .NET 10 y perfil **DJ Tracks (Api + UI)**,
con FFmpeg disponible para la API; web `http://localhost:5050`, API
`http://localhost:5247`. Configurar las cuatro rutas `Paths:*` existentes,
Data escribible, y `Subsonic:Username`/`Subsonic:Password` exclusivos mediante
user-secrets; reiniciar API. Un emulador Android accede a
`http://10.0.2.2:5247`; un móvil físico necesita una escucha y dirección de
la LAN/VPN accesibles y el firewall correspondiente. En Docker, reconstruir
con `docker compose up -d --build` y usar `http://IP_DEL_SERVIDOR:5050`
o el `UI_PORT` configurado. No exponer la API/BD directamente.

**Checklist de la entrega (nuevo y regresión):** aceptada globalmente; las
casillas conservan las comprobaciones propuestas, sin resultados individuales
detallados por el usuario.

- [ ] Con una playlist manual y otra automática visibles en la web, actualizar
  el catálogo de Tempus: aparecen ambas con nombre y número de canciones.
- [ ] Abrir ambas playlists y reproducir un Track y un Remember: canciones,
  carátulas, audio y desplazamiento siguen funcionando; el servidor sigue
  rechazando la edición mediante Subsonic.
- [ ] En una copia de la biblioteca, añadir un MP3 que cumpla los filtros y
  actualizar el catálogo: la automática refleja la nueva entrada y permite abrirla.
- [ ] Con copias y una playlist cuyo M3U tiene duraciones `#EXTINF` válidas,
  retirar temporalmente un MP3: el catálogo aún muestra las playlists; la
  afectada no carga una lista parcial y la otra se abre normalmente.
  Restaurarlo recupera la apertura sin modificar las referencias.
- [ ] Revisar que los listados, la cola y la gestión de playlists en la web
  siguen funcionando. Si Tempus no muestra el catálogo, registrar su versión,
  mensaje y error Subsonic sin compartir URLs con credenciales, token ni salt.

**Comprobaciones del agente:** solución compilada sin errores ni advertencias;
API aislada y MP3 sintéticos. Antes: catálogo Subsonic fallido con MP3
ausente/corrupto/bloqueado; después: catálogo correcto con `#EXTINF` conocido,
manteniendo los errores al abrir una playlist inválida. Duraciones fraccionarias
y desconocidas combinadas sin duplicar la suma, playlist vacía, error explícito
si no se puede resolver una duración desconocida, automática viva de tres a
cuatro entradas con duración correcta, detalle y Range 206 con 16 bytes.
JSON/XML y alias `.view`, autenticación incorrecta rechazada y edición no
admitida. Sin datos reales, emulador ni ejecución del cliente Android.

**Limitaciones:** el catálogo usa los tiempos guardados en el M3U, que pueden
diferir de los tags actuales. Sigue leyendo los MP3 sin duración conocida y los
nuevos que una automática incorpora al M3U. M3U inválidos, almacenamiento
inaccesible o duración desconocida imposible de resolver siguen siendo errores
explícitos, no catálogos parciales. Abrir una playlist sigue leyendo sus MP3.
El cliente puede no presentar los errores Subsonic. La aceptación global del
usuario no aporta versión del cliente, mediciones ni detalle del almacenamiento.

## Carátulas en los listados y Subsonic

**Requisitos:** Visual Studio 2026 con perfil **DJ Tracks (Api + UI)**,
.NET 10, API `http://localhost:5247` y UI `http://localhost:5050`. Configurar
en user-secrets de la API `Paths:Tracks`, `Paths:Sessions`, `Paths:Remember`
y `Paths:Data` con rutas absolutas existentes y permisos adecuados, y
`Subsonic:Username` y `Subsonic:Password` para Tempus. Usar MP3 de cada
biblioteca con carátula incrustada JPEG, PNG, GIF o WebP y otros sin imagen.
En Docker, seguir `docs/DESPLIEGUE-DOCKER.md`, reconstruir con
`docker compose up -d --build` y conectar Tempus a la URL de la UI accesible
desde el dispositivo, con las credenciales Subsonic configuradas.

**Checklist de la entrega:** el usuario confirma que funciona todo, sin
especificar el resultado individual de cada comprobación.

- [ ] Abrir Tracks, entrar en un estilo y aplicar filtros: cada canción con
  imagen muestra su propia miniatura; sin imagen aparece «Sin carátula o no
  disponible». Comprobar nombres con espacios, scroll y tema claro/oscuro.
- [ ] Abrir una sesión y las categorías Cortas y Largas de Remember: las
  miniaturas corresponden a cada MP3; los que no tienen imagen muestran el
  indicador. Cambiar de carpeta o categoría no conserva imágenes anteriores.
- [ ] En Tempus, explorar Tracks, Sessions y Remember y comprobar las imágenes
  de canciones con carátula, así como el comportamiento de las que no tienen.
  Repetir tras reconstruir Docker y desde el dispositivo real.
- [ ] Reproducir y añadir a la cola elementos de las tres bibliotecas: audio,
  onda y carátula de «Ahora suena» siguen correspondiendo al elemento activo.

**Comprobaciones del agente:** compilación de la solución y llamadas aisladas
con MP3 sintéticos a las tres bibliotecas, miniaturas UI y ambos nombres de
`getCoverArt`; ausencia de imagen, ID inválido y autenticación incorrecta.
No consta el detalle de las comprobaciones realizadas por el usuario.
Subsonic entrega la imagen original y no redimensiona el parámetro `size`.
La incidencia de playlists en Tempus no forma parte de este cambio.

## Revisión de rutas: configuración del servidor y datos unificados

**Validación:** el usuario la acepta globalmente el 30/11/2026
(«Todo está validado, continua»), sin especificar pruebas ni entornos concretos.

**Requisitos de arranque:**

- **Visual Studio 2026:** perfil **DJ Tracks (Api + UI)**, .NET 10, FFmpeg
  disponible para la API; UI `http://localhost:5050`, API
  `http://localhost:5247`. Configurar mediante user-secrets de la API
  `Paths:Tracks`, `Paths:Sessions`, `Paths:Remember` y `Paths:Data` con rutas
  absolutas Windows. Crear previamente la raíz `dj-tracks-data` y dar
  lectura/escritura al usuario de la API. Las bibliotecas necesitan lectura.
- **Docker Ubuntu:** `.env` con `TRACKS_PATH`, `SESSIONS_PATH`,
  `REMEMBER_PATH`, `DJ_TRACKS_DATA_PATH`, `POSTGRES_PASSWORD` y, opcionalmente,
  `UI_PORT`. Las cuatro carpetas del host deben existir; música legible y
  datos escribibles por UID 1654. Ejecutar `docker compose config --quiet`
  y `docker compose up -d --build`; abrir `http://IP_DEL_SERVIDOR:5050`.
- Para migrar, detener API, respaldar los datos y seguir `README.md`:
  copiar M3U a `playlists`, JSON de marcas a `session-marks` y ajustar
  referencias relativas de M3U manuales. Las ondas se pueden regenerar o
  copiar del antiguo `App_Data/Waveforms` a `tracks-waves`.
  No borrar volúmenes ni datos originales; no se migran automáticamente.

**Checklist de la entrega (nuevo y regresión):** aceptación global, sin
confirmación individual de cada comprobación.

- [ ] Arrancar sin entrar en Configuración: se crean solo `playlists`,
  `session-marks` y `tracks-waves` bajo datos; las tres bibliotecas se
  exploran con las rutas configuradas, sin guardar ajustes.
- [ ] Abrir `/settings`: no hay campos ni botones de guardado de rutas;
  tema claro/oscuro, selector de tema y prueba PostgreSQL siguen funcionando.
- [ ] Reproducir Tracks, Sessions y Remember; comprobar audio, seek, onda,
  carátula y cola. Se generan JSON de onda en `tracks-waves`, no en App_Data;
  al volver a reproducir/reiniciar se reutilizan si el audio no ha cambiado.
- [ ] Crear/renombrar una playlist manual, añadir Tracks/Remember y cargarla:
  M3U en `playlists`; reiniciar y volver a cargar conserva nombre/canciones.
  Una automática sigue reflejando incorporaciones al volver a abrirla.
- [ ] Crear, sustituir y borrar una marca en una sesión con TXT compatible:
  JSON en `session-marks`; tras reiniciar se conserva y permite saltar desde
  el tracklist y la onda sin alterar pausa/reproducción.
- [ ] Con copias migradas, abrir y reproducir playlists manuales/automáticas
  y comprobar marcas anteriores antes de retirar los respaldos.
- [ ] Cambiar una ruta, reiniciar API (VS) o ejecutar
  `docker compose up -d dj-tracks` (Docker): se usa la nueva ruta sin consultar
  `settings.json`. Editar `.env` sin recrear no cambia el proceso existente.
- [ ] En un entorno de prueba, una ruta obligatoria vacía/relativa o raíz de
  datos ausente/sin permisos impide iniciar con error explícito y no crea
  la raíz. Una biblioteca desconectada devuelve error sin éxito vacío ni
  sobrescribir playlists; al recuperarla vuelve a funcionar.

**Comprobaciones realizadas por el agente (15/11/2026):**

- `dotnet build DjTracks.slnx`: correcto, 0 errores y 0 advertencias.
- API/UI locales aisladas, con MP3 sintéticos y sin acceder a bibliotecas
  ni PostgreSQL reales: variables de entorno sobre appsettings vacío,
  creación de exactamente tres subcarpetas, sin temporales residuales,
  navegación/filtros/resúmenes de las tres bibliotecas, carátulas y audio
  Range 206 correctos. GET/PUT `/api/settings` devuelven 404.
- Ondas completas de las tres bibliotecas guardadas en `tracks-waves`;
  caché reutilizada sin cambiar su fecha, incluso tras reiniciar.
  Si desaparece la carpeta, error NDJSON explícito sin recrearla.
- Playlist manual con Tracks/Remember, renombrado y playback; automática
  con dos coincidencias; M3U en `playlists`. Marca en `session-marks`;
  playlists y marca conservadas al reiniciar.
- Opciones ausentes/relativas, raíz de datos ausente y colisión de un archivo
  con `tracks-waves`: arranque rechazado explícitamente. Raíz ausente no
  creada. Biblioteca ausente: API arranca, consulta 503 sin crear carpetas.
  Cambiar el entorno del proceso padre no altera la API ya arrancada.
- HTML de `/settings` sin formulario de rutas, con tema y prueba PostgreSQL.
  No se atribuye validación visual ni interacción del navegador a esta lectura.
- Docker Desktop con contenedores Linux, proyecto y datos efímeros aislados:
  Compose válido, imágenes API/UI construidas y DB/API/UI arrancadas.
  API como UID 1654; único bind de datos con tres subcarpetas; audio Range
  y ondas de las tres bibliotecas a través de la URL pública de UI.
  Recrear API/UI conserva y reutiliza las ondas del host. Una raíz `/usr`
  no escribible por UID 1654 impide arrancar con `UnauthorizedAccessException`.
  Contenedores, red, imágenes y volúmenes del proyecto de prueba retirados.
- No se generaron tests ni se modificaron datos de instalaciones existentes.
  En esa entrega quedaban pendientes la validación visual, la migración con
  M3U/marcas y el despliegue en Ubuntu/NAS real. La aceptación global del
  30/11/2026 cierra la validación, sin precisar cuáles de estas pruebas se hicieron.

**Limitaciones:** sin migración automática ni recarga de configuración en
caliente. Cambiar la ubicación de playlists exige revisar sus referencias
relativas; las rutas internas `/music/Tracks` y `/music/Remember` se mantienen
en Docker. PostgreSQL y claves de Blazor conservan sus volúmenes separados;
solo los datos de ficheros de la API se unifican.

## Historial de entregas y confirmaciones

- **F2.3 validada globalmente por el usuario e integrada**:
  rama `fase/f2-3-marcas-tracklist`, desde `develop` con F6.1 integrada.
  PR [#23](https://github.com/dgomezc/dj-tracks/pull/23) mergeado en `develop`
  (`3201c116fd515d82f8e8ddd15363f8a57098ff0c`).
  Decisiones del 15/11/2026: carpeta independiente configurable y escribible;
  asociar marcas al texto exacto, avisar de duplicados y de marcas sin línea;
  conservar el único reproductor inferior.
  Revisión solicitada: «A veces los tooltips de las marcas no desaparecen y
  es imposible borrar o editar las marcas» y añadir líneas verticales
  pulsables en la onda. Sin atribuir comprobaciones individuales no confirmadas.
  El usuario prefiere recuperar los botones con icono y tooltip sin el bloqueo.
  Después indica que funcionan bien, pero la captura muestra los iconos muy
  separados y desalineados. Tras corregirlos confirma «ok, ya está perfecto.
  continúa» el 15/11/2026; esta confirmación se refiere a la corrección visual
  y no detalla otras comprobaciones individuales. Autoriza mezclar el PR y
  continuar el 15/11/2026. Posteriormente confirma «la tarea f2.3 la podemos
  dar por terminada, mezcla lo que necesites pero no continúes». Esta aceptación
  global no atribuye comprobaciones individuales adicionales ni implica haber
  probado Docker para F2.3.
- **F6.1 validada por el usuario el 15/11/2026 y mergeada**:
  rama `fase/f6-1-docker`, desde `develop` con F5.2 integrada.
  PR [#22](https://github.com/dgomezc/dj-tracks/pull/22) mergeado en `develop`
  el 15/11/2026 a las 08:17:09 UTC, commit `73e79da7d574b698e08f050816ff9b085cb165ad`.
  El 15/11/2026 el usuario confirma: «El despliegue en docker ha funcionado
  correctamente». Después confirma: «todos los checklist han pasado
  correctamente». Posteriormente autoriza: «Todo ok, mezcla el PR pero no
  continúes a la siguiente fase». No iniciar fases posteriores hasta nueva
  instrucción del usuario; posteriormente solicita expresamente F2.3.
  Decisiones del 12/11/2026: PostgreSQL nuevo junto a API/UI, una única URL
  pública para interfaz/audio y API/BD internas.
- **F5.2 validada globalmente por el usuario el 12/11/2026**:
  rama `fase/f5-2-dashboard`, desde `develop` con F5.1 integrada.
  PR [#21](https://github.com/dgomezc/dj-tracks/pull/21) mergeado en `develop`
  el 12/11/2026 a las 13:11:17 UTC, commit
  `06b96d763e7e3428598000e7a853f804ff908efa` (comprobado en GitHub).
  Decisiones confirmadas el 12/11/2026: selector de últimos 7 días, 30 días
  o todo el historial; 10 entradas por lista. Inicio muestra el dashboard.
  Confirmación: «todo ok, continua». Autoriza integrar el PR y continuar
  con F6.1. Aceptación global, sin atribuir pruebas individuales adicionales
  al usuario ni ampliar las comprobaciones del agente.
- **F5.1 validada globalmente por el usuario el 12/11/2026**:
  rama `fase/f5-1-estadisticas-reproducciones`, desde `develop` con F4.4
  integrada. PR [#20](https://github.com/dgomezc/dj-tracks/pull/20) mergeado
  en `develop` el 12/11/2026 a las 12:48:49 UTC, commit
  `e089cead40869faaaba1234fb11c8f7089d82fc9` (comprobado en GitHub).
  Confirmación: «Todo Ok, continúa». Incluye la revisión de conexión desde
  Configuración; autoriza integración y continuación con F5.2.
  Aceptación global, sin atribuir pruebas individuales adicionales al usuario
  ni ampliar las comprobaciones del agente. Decisión confirmada: una escucha
  se registra al acumular 30 segundos efectivos; es un umbral fijo, sin
  excepción para pistas más cortas.
  Revisión del 12/11/2026: endpoint y sección en Configuración para probar
  conexión e historial de migraciones, incluida en esta aceptación global.
- **F4.4 validada globalmente por el usuario**:
  rama `fase/f4-4-playlists-vivos`, desde `develop` con F4.3 integrada.
  PR [#19](https://github.com/dgomezc/dj-tracks/pull/19) mergeado en
  `develop` el 12/11/2026 a las 09:48:38 UTC, commit
  `0e1b5938562e20bd11e5a24a0e037038950eef3a` (comprobado en GitHub).
  Merge autorizado por la confirmación del 12/11/2026:
  «Ok, todo correcto. Continúa». Esta aceptación global no atribuye pruebas
  individuales adicionales al usuario. Integración y continuación con F5.1
  autorizadas; no marcar F5.1 como validada sin una confirmación posterior.
  Decisión confirmada: actualizar al abrir o volver a cargar, sin cambios
  espontáneos de la pantalla ni de la cola existente.
- **F4.3 validada globalmente por el usuario** (03/11/2026):
  rama `fase/f4-3-automaticos`, desde `develop` limpio con F4.2a integrada.
  PR [#18](https://github.com/dgomezc/dj-tracks/pull/18) **mergeado** en
  `develop` el 03/11/2026 a las 13:05:03 UTC, commit
  `113987d632084ef5d6666ec2b494363fcf0319a0` (comprobado en GitHub).
  Confirmación: «todo ok, continua». Autoriza su integración y
  continuación con F4.4; no atribuye pruebas individuales adicionales.
  Decisiones confirmadas en esta sesión: solo cambiar canciones mediante
  filtros/regeneración, estilos completos y todo Remember opcional; detalle abajo.
- **F4.2a validada globalmente por el usuario el 03/11/2026**:
  «Ok, damos esto por validado. Mezcla el PR». Incluye el reproductor B y
  las revisiones de onda RMS/realce visual. Autorizado el merge del
  PR [#17](https://github.com/dgomezc/dj-tracks/pull/17) hacia `develop`;
  **mergeado** el 03/11/2026 a las 10:54:13 UTC, commit
  `70703599a7fbb7b78949199e1f155f996bb5bd7d` (comprobado en GitHub).
  Esta aceptación sustituye los estados pendientes históricos de abajo,
  sin atribuir pruebas individuales adicionales al usuario o al agente.
  F4.3 se desarrolla en esta sesión de continuidad por petición posterior.
- Planificación: PR #1 mergeado.
- F0.1: validada por el usuario el 26/10/2026, incluido el inicio conjunto; PR [#2](https://github.com/dgomezc/dj-tracks/pull/2) mergeado en `develop` (estado comprobado en GitHub).
- Continuación anterior autorizada el 26/10/2026: "Validado. Continua". Sustituida por la pausa explícita de F1.2 indicada abajo.
- F0.2: validada por el usuario el 26/10/2026, incluidas la restauración de campos de texto y las descripciones. Confirmación: "Todo Ok, mezcla el PR y continúa como dijimos en el proyecto principal". PR [#3](https://github.com/dgomezc/dj-tracks/pull/3) mergeado en `develop` el 26/10/2026 a las 11:30:56 UTC, commit `88571b9` (comprobado en GitHub).
- F1.1: **validada por el usuario el 26/10/2026** con "Funciona todo. Continua". Aceptación global de la entrega y autorización de continuación; no amplía las comprobaciones individuales del agente. PR [#4](https://github.com/dgomezc/dj-tracks/pull/4) mergeado en `develop` a las 14:57:01 UTC, commit `e70aafc` (comprobado en GitHub).
- F1.2: **validada globalmente por el usuario el 26/10/2026**, incluida la multiselección, con "Perfecto, haz el PR pero de momento no sigas." No consta informe individual de cada comprobación; esta aceptación no amplía las pruebas del agente.
- El 27/10/2026 el usuario autorizó integrar el port en el checkout original y mezclar los PRs: "trae los cambios y deja los pr mezclados y las ramas estables". F1.3 quedó pausada en esa entrega y se reanudó tras la instrucción posterior "continúa".
- F1.3: **validada por el usuario el 27/10/2026** con «Todo ok, continúa». PR [#7](https://github.com/dgomezc/dj-tracks/pull/7) mergeado en `develop` el 27/10/2026 a las 10:34:24 UTC; merge commit `d86e1c4` (comprobado en GitHub).
- F1.4: **validada globalmente por el usuario el 27/10/2026** con «todo ok, continua», incluida la revisión de carga progresiva. Esta confirmación no amplía las comprobaciones individuales del agente. PR [#8](https://github.com/dgomezc/dj-tracks/pull/8) mergeado en `develop` a las 14:26:25 UTC; merge commit `1d43cc8`.
- F1.5: **validada globalmente por el usuario el 28/10/2026** con «Todo ok, continúa», incluidas las revisiones sin duplicados, indicador activo y panel fijo al hacer scroll. PR [#9](https://github.com/dgomezc/dj-tracks/pull/9) mergeado en `develop` a las 06:28:03 UTC, commit `b90f570` (comprobado en GitHub). Esta confirmación no amplía las comprobaciones individuales del agente.
- F1.6: **validada globalmente por el usuario el 28/10/2026** con «Todo ok. Mezcla el pr y de momento para.». PR [#10](https://github.com/dgomezc/dj-tracks/pull/10) mergeado en `develop` a las 06:39:27 UTC, commit `0d48c5c`. Esta aceptación no amplía las comprobaciones individuales del agente. La pausa posterior se levantó solo para F2.1.
- **Migración transversal MudBlazor → Blazor Blueprint (28/10/2026): validada por el usuario el 28/10/2026**, incluido el selector de temas («Funciona todo Ok. Mezcla el PR»). PR [#11](https://github.com/dgomezc/dj-tracks/pull/11) mergeado en `develop` (ver sección "Migración a Blazor Blueprint"). Las fases siguientes deben respetar `AGENTS.md` y `docs/ARQUITECTURA.md` (sección 8).
- PR #11 comprobado mergeado en `develop` (`948ad2a`), checkout original actualizado por fast-forward e instrucciones de Blueprint releídas.
- F2.1 **validada globalmente por el usuario el 28/10/2026** con «todo ok, continua»,
  incluidas las revisiones de estructura, Play, onda y carátula. Esta aceptación
  no amplía las comprobaciones individuales del agente. Autorizada la integración
  del PR [#12](https://github.com/dgomezc/dj-tracks/pull/12) y continuación con F2.2.
- PR #12 mergeado en `develop` el 28/10/2026 a las 09:59:32 UTC, commit `8bb2fd1`
  (comprobado en GitHub); checkout original actualizado por fast-forward.
- F2.2 en `fase/f2-2-tracklist`: lectura y presentación del tracklist de la sesión
  activa. **Validada globalmente por el usuario el 28/10/2026** con «Ok, sigue a
  la siguiente fase», incluida la revisión responsive. Esta aceptación no amplía
  las comprobaciones individuales del agente. Autorizada la integración del
  PR [#13](https://github.com/dgomezc/dj-tracks/pull/13). Continuación confirmada:
  F3.1 Remember; F2.3 opcional queda para el final.
- PR #13 mergeado en `develop` el 28/10/2026 a las 12:29:27 UTC, commit `afdc690`
  (comprobado en GitHub); checkout original actualizado por fast-forward.
- F3.1 Remember en `fase/f3-1-remember`, PR [#14](https://github.com/dgomezc/dj-tracks/pull/14)
  validada globalmente por el usuario el 28/10/2026 con «ok, continua».
  Esta aceptación no amplía las comprobaciones individuales del agente.
  Autorizadas su integración y la continuación con F4.1; F2.3 opcional
  sigue aplazada para el final.
- PR #14 mergeado en `develop` el 28/10/2026 a las 13:23:10 UTC, commit `9441862`
  (comprobado en GitHub); checkout original actualizado por fast-forward.
- F4.1 playlists manuales validada por el usuario el 02/11/2026 («Perfecto, sigue
  con el siguiente punto») y mergeada en `develop` mediante PR
  [#15](https://github.com/dgomezc/dj-tracks/pull/15), commit
  `b5990820ddb692e46052b636873f34a511f2d0ed`. F4.2 se desarrolló en
  `fase/f4-2-export-m3u`, PR [#16](https://github.com/dgomezc/dj-tracks/pull/16)
  hacia `develop`. Revisada el 03/11/2026 (guardado automático solo en
  M3U, sin botón de exportar ni «Raíz M3U») y validada globalmente por el usuario
  ese día. PR #16 **mergeado** el 03/11/2026 a las 08:20:29 UTC,
  commit `43b4d734235643bb994bc82176dbde28616001e8` (comprobado en GitHub).
  F2.3 aplazada al final.
  Decisión confirmada: cargar añade al final, sin duplicados ni interrumpir
  audio; no sustituye la cola.
- **F4.2a extra: reproductor inferior, opción B**, autorizada el 03/11/2026:
  «Me gusta más la opción B. Realiza la implementación lo más parecido posible
  a esta opción». Rama `dgomezc-disenos-del-reproductor`, desde `develop`
  con F4.2 integrada. Implementada y pendiente de validación del usuario;
  PR [#17](https://github.com/dgomezc/dj-tracks/pull/17) abierto hacia `develop`.
  No autoriza merge ni continuar con F4.3.
  La elección de maqueta no equivale a validar la implementación.
- Revisión F4.2a del 03/11/2026: el usuario reporta que la onda aparece solo al
  terminar de generarse y que los valores se ven saturados. Se refuerza el
  streaming sin buffering en las tres bibliotecas, se corrige el progreso a
  enteros y se elimina la amplificación visual por normalización/raíz cuadrada.
  **Pendiente de nueva comprobación del usuario; no validada ni autorizada para merge.**
- Segunda revisión F4.2a: el usuario sigue viendo la onda amplificada con bajos
  potentes y pide revisar el algoritmo y borrar la caché. Se sustituyen los
  máximos absolutos por RMS estéreo, también al agrupar barras en pantalla.
  Caché v2 y cinco JSON de ondas eliminados en este workspace.
  **Pendiente de nueva validación con música real; PR #17 sin autorización de merge.**
- Tercera revisión F4.2a: el usuario indica «ahora las ondas han quedado un poco
  pequeñas». Se conserva RMS/caché v2 y se añade únicamente un realce visual
  suave fijo de niveles bajos/medios, sin normalización por canción ni recorte
  de los niveles altos. **Pendiente de validación; no autoriza merge ni F4.3.**
- El 03/11/2026 el usuario confirma «ahora está perfecto» tras el ajuste visual
  de la onda. **Tamaño/aspecto de la onda aceptados**. La confirmación no detalla
  pruebas de carga, caché, bibliotecas, cola o móvil y no se extiende a ellas.
  Pregunta qué queda por hacer/probar: no autoriza merge ni iniciar F4.3.
- Revisión de F4.1 pedida el 28/10/2026: «Pon tooltips a los botones que sólo tienen
  icono… Para crear o editar un playlist creo que es mejor hacerlo desde una ventana
  modal con opciones de aceptar y cancelar». Aplicada y validada dentro del PR #15.
- Segunda revisión de F4.1 (28/10/2026): «Desde el listado de canciones de la playlist
  deberíamos tener un botón para escuchar la canción o para añadirla a la cola. El botón
  de añadir nuevo playlist debería estar en el panel izquierdo… Para editar o renombrar
  una playlist podemos poner un botón al lado del nombre de la playlist en el panel
  izquierdo». Aplicada y validada dentro del PR #15.
- Eliminados ambos `Class1.cs` vacíos por petición expresa del usuario del 28/10/2026, en commit separado de F2.1. No quedan esos cambios locales pendientes.
- Checkout original actualizado por fast-forward a `develop` después de integrar F1.2; el trabajo de F1.3 se desarrolla en su rama dedicada. La rama del port se conserva como historial; no se han borrado ni reescrito ramas.
- Entrega F1.2: PR [#5](https://github.com/dgomezc/dj-tracks/pull/5) **mergeado** en `develop` el 27/10/2026 a las 07:13:41 UTC, commit `8fc21f1` (comprobado en GitHub). Incluye el port y ambos historiales sin force-push. PR #6 también mergeado; no queda PR de F1.2 pendiente.
- Continuidad confirmada: trabajar directamente en el checkout original, sin nuevos worktrees. Se han preservado los cambios locales preexistentes en los dos `Class1.cs`, sin incluirlos en los commits.
- Novedad: `/tracks` conserva la navegación Año → Estilo y añade filtros plegables por año, estilo/grupo y subestilo. `/settings` conserva los cinco inputs de texto con sus ayudas, sin selector.
- Revisión del 26/10/2026: el usuario rechazó el selector de carpetas y pidió volver al formulario anterior. Retirados los botones Examinar, el diálogo y el endpoint de navegación; se mantienen los cinco campos de texto, la validación y el guardado originales. La elección previa del selector queda revocada.
- **Refactor transversal Vertical Slices: validado por el usuario el 27/10/2026** con "Perfecto, documenta toda la arquitectura actual… Después mezcla el PR y sigue con el siguiente paso". Arquitectura documentada en `ARQUITECTURA.md`. PR [#6](https://github.com/dgomezc/dj-tracks/pull/6) mergeado en `develop` (`c7c1508`). Diseño validado en `arquitectura/flujo-get-tracks.html` ("Cambia todas las llamadas").
- Port F1.2 recibido de `dgomezc-fase-f1-2-filtros` (`1354305` código, `c38cddb` documentación). Se integra mediante merge en la rama original: se conservan ambos historiales y se resuelven los conflictos de código con la versión adaptada a Result/FluentValidation. Sin PR duplicado ni reescritura de ramas. Cambios preexistentes y JSON privado conservados; no se borran worktrees.
- Comprobación de integración en checkout original (27/10/2026): `src` coincide con el port recibido; compilación completa con 0 errores y advertencias. API/UI aisladas con MP3 sintéticos: multiaño/multigrupo/multisubestilo, alias, ausencia de duplicados, resultados vacíos, explorador, errores 400/404, opciones, carga de ajustes y página Tracks correctos. No equivale a validación visual de biblioteca real. Servicios y fixtures temporales retirados después de comprobar.

## F6.2: Subsonic (PR #24)

**Aceptada por el usuario con incidencias conocidas; merge autorizado.** Se implementan
carpetas Tracks, Sessions y Remember, reproducción, transcodificación, descarga
del MP3 original y playlists manuales/automáticas de solo lectura. El usuario
autorizó `download`; Tempus también puede guardar audio mediante `stream` y el
servidor no puede distinguirlo de una reproducción. No se registran estadísticas
de Tempus ni se permite editar playlists mediante esta API.
El tutorial de despliegue y conexión está disponible en
[`DESPLIEGUE-DOCKER.md`](DESPLIEGUE-DOCKER.md) y
[`DESPLIEGUE-DOCKER.html`](DESPLIEGUE-DOCKER.html). Es una ampliación de
documentación, no una confirmación de las comprobaciones individuales.

El 26/11/2026 el usuario informa de que no aparecen playlists ni carátulas
en Tempus, y dice que todo lo demás funciona bien. Autoriza cerrar esta fase
y mezclar el PR, con las carátulas web/Subsonic en otra tarea. No se declaran
resueltas las playlists de Tempus ni se atribuyen comprobaciones individuales
adicionales. Antes había informado de un fallo de autenticación de PostgreSQL;
no consta confirmación específica sobre cómo se resolvió.

**Requisitos:** biblioteca real con MP3 en las tres carpetas, Remember con
`Cortas` y `Largas`, y al menos una playlist manual y otra automática con
canciones. Usar copias si se altera la biblioteca para comprobar actualización.
FFmpeg debe estar disponible para la API si se prueba transcodificación.
Configurar usuario y contraseña Subsonic **exclusivos**, no reutilizados.

- **Visual Studio 2026:** perfil **DJ Tracks (Api + UI)** y .NET 10; configurar
  las cuatro claves `Paths:*` según `README.md` y, en los user-secrets de la
  API, `Subsonic:Username` y `Subsonic:Password`. Reiniciar API. UI:
  `http://localhost:5050`; API: `http://localhost:5247`. Para un emulador
  Android, indicar en Tempus `http://10.0.2.2:5247`. Un móvil físico requiere
  configurar una escucha accesible y firewall para la LAN/VPN; los perfiles
  normales solo escuchan en localhost.
- **Docker Ubuntu:** seguir la migración y requisitos de rutas de `README.md`,
  añadir `SUBSONIC_USERNAME` y `SUBSONIC_PASSWORD` a `.env`, ejecutar
  `docker compose config --quiet` y `docker compose up -d --build`. En Tempus
  usar `http://IP_DEL_SERVIDOR:5050` o el `UI_PORT` elegido. La API y la BD
  no se publican directamente.
- En Tempus introducir esas credenciales y usar autenticación por token,
  no la opción de contraseña de baja seguridad. Restringir el acceso a LAN/VPN;
  HTTPS es recomendable. Los tokens en URL pueden filtrarse y reutilizarse.
  La autenticación no protege la UI ni los endpoints `/api` existentes.

**Checklist de la entrega original (sin confirmación individual):**

- [ ] Conectar Tempus con las credenciales correctas: la conexión se acepta;
  probar una contraseña incorrecta y verificar que se rechaza.
- [ ] Explorar por carpetas Tracks (año/estilo), Sessions (año/carpeta) y
  Remember (Cortas/Largas): aparecen las carpetas y MP3 correspondientes.
- [ ] Reproducir un MP3 de cada biblioteca: el audio suena; pausa, continuación
  y desplazamiento funcionan para el audio original.
- [ ] Abrir una playlist manual y otra automática: muestran sus canciones y
  permiten reproducirlas; no se pueden modificar desde Subsonic. Añadir una
  canción que cumpla los filtros en una copia de la biblioteca y volver a
  abrir la automática: debe reflejarla.
- [ ] Si se utiliza transcodificación en Tempus, probar una reproducción con
  el formato/bitrate deseado y comprobar audio y comportamiento al buscar.
  Para clientes compatibles, descargar con `download` y comparar el MP3 con
  el original: debe ser idéntico.
- [ ] Comprobar que la UI web sigue explorando y reproduciendo las tres
  bibliotecas y que las playlists existentes siguen disponibles.

**Comprobado por el agente:** `dotnet build DjTracks.slnx`, sin errores ni
advertencias; `docker compose config --quiet` con valores sintéticos. Con
API/UI aisladas y datos sintéticos: autenticación correcta, incorrecta y no
configurada; XML/JSON, proxy, tres bibliotecas, Range 206 con bytes exactos,
descarga idéntica, errores de ID/formato/almacenamiento, playlists manuales y
automáticas con actualización, rechazo de edición y transcodificación
MP3/Opus/AAC/Ogg comprobada con `ffprobe`. No se usaron datos reales.

**Limitaciones:** el usuario ha probado Tempus y Docker y ha informado de
playlists y carátulas ausentes; no consta el resultado individual de cada
comprobación anterior. El agente no ha probado Tempus ni Docker real en F6.2.
Operaciones no implementadas, búsqueda y vistas de artista/álbum devuelven
error. Las playlists no contienen Sessions. Los IDs cambian si se mueve o
renombra el fichero. En audio transcodificado no se admite `timeOffset` ni
Range arbitrario (solo `bytes=0-`); el desplazamiento puede no funcionar.
`getIndexes` no aprovecha `ifModifiedSince`. Los logs de clientes y proxies
externos pueden registrar credenciales/token; no existe TLS incorporado.

## F2.3: marcas de tracklist (PR #23; validado e integrado)

Las marcas se guardan automáticamente como JSON en una carpeta nueva, separada
de Sessions. Solo se puede marcar una línea no vacía y única. Al pulsar una
línea marcada se salta a su tiempo sin cambiar pausa/reproducción; se puede
sustituir o borrar. Los cambios de orden conservan las marcas por texto exacto.
Las marcas de líneas ausentes se conservan y se muestra un aviso; las líneas
duplicadas no se pueden usar hasta hacerlas únicas. No se modifica el TXT.
Si se renombra el MP3 o sus carpetas, sus marcas dejan de asociarse; no se
migran automáticamente. Se admite un solo proceso de API por carpeta de marcas.

**Requisitos:** Visual Studio 2026 y .NET 10; perfil **DJ Tracks (Api + UI)**,
UI `http://localhost:5050`, API `http://localhost:5247`, FFmpeg en la API.
Crear una carpeta para marcas con permisos de lectura/escritura y disponer de
una sesión MP3 con TXT compatible; usar copias para editar el TXT. En
Configuración, conservar las rutas existentes, introducir la nueva carpeta
«Marcas de sesiones» y guardar las cinco rutas. Un JSON de ajustes anterior
se puede leer sin configurar marcas, pero hay que completar la nueva ruta para
guardar ajustes o usar las marcas.

**Checklist propuesta al usuario en la entrega:**

- [ ] **Revisión de iconos:** pasar el puntero y tabular por Marcar, Sustituir
  y Borrar: se muestra el tooltip de la acción y desaparece al salir. Crear,
  actualizar y borrar repetidamente, incluso con el tooltip visible: ningún
  tooltip queda huérfano ni impide utilizar los controles.
- [ ] **Corrección visual:** con líneas marcadas y sin marcar, comprobar que
  los iconos quedan juntos y alineados entre filas; repetir en ventana estrecha.
- [ ] **Nuevo:** crear marcas al principio, centro y final; las líneas aparecen
  en la onda en sus posiciones. Pulsarlas mientras suena y en pausa: el audio
  salta al tiempo exacto y conserva su estado. Crear, actualizar y borrar:
  las líneas aparecen, se mueven y desaparecen sin recargar.
- [ ] **Nuevo:** cambiar de sesión o a Tracks/Remember, volver a la sesión,
  redimensionar y probar con teclado: solo se muestran las marcas asociadas
  a la sesión activa y las líneas pulsables siguen siendo utilizables.
  Al recargar un TXT con líneas duplicadas o modificadas, no aparecen las
  marcas ambiguas o huérfanas en la onda.
- [ ] Reproducir la sesión y marcar dos líneas a tiempos diferentes: aparecen
  los tiempos y la reproducción continúa sin interrupción.
- [ ] Pulsar una línea marcada mientras suena y después en pausa: salta al tiempo
  correspondiente y conserva respectivamente reproducción y pausa.
- [ ] Sustituir una marca, borrar otra y recargar el tracklist o reiniciar la
  aplicación: se conservan los cambios y no se modifica el TXT.
- [ ] Reordenar las líneas del TXT de copia y recargar: las marcas siguen a su
  texto. Modificar una línea marcada: se avisa de la marca no asociada; restaurar
  el texto la recupera. Duplicar una línea: se avisa y se deshabilitan sus acciones.
- [ ] Cambiar a otra sesión y a Tracks/Remember, navegar y usar la cola: no se
  aplican marcas a otro audio y la barra, onda y reproducción siguen funcionando.
- [ ] En una sesión sin TXT o con TXT vacío y con la carpeta de marcas inaccesible,
  comprobar los avisos correspondientes sin interrumpir el audio.
- [ ] En ventana estrecha y tema claro/oscuro, comprobar legibilidad y botones.
- [ ] Si se usa Docker: crear una carpeta escribible por UID 1654, añadir
  `SESSION_MARKS_PATH` al `.env`, reconstruir con `docker compose up -d --build`
  y configurar `/music/SessionMarks`. Crear una marca, recrear contenedores y
  comprobar que persiste; Sessions sigue montada en solo lectura.

**Comprobado por el agente:** compilación de la solución; API con audio/TXT
sintéticos: persistencia, reordenación y rechazo de líneas duplicadas o cambiadas.
En navegador aislado se creó y borró una marca y se saltó a otra con audio pausado.
Compose se validó sintácticamente con valores sintéticos; no se ha validado
un despliegue Docker de F2.3 ni el entorno real del usuario. También se
comprobó que los ajustes antiguos se leen y que un JSON de marcas corrupto
no se sobrescribe. El servidor MCP de Blazor Blueprint no estaba disponible
en esta sesión; se reutilizaron los controles existentes del proyecto.

**Revisión comprobada por el agente:** compilación sin errores ni advertencias;
en navegador con sesión sintética de 30 segundos, la onda se generó, mostró
marcas en 3, 15 y 27 segundos y el salto a 15 segundos conservó pausa y
reproducción en comprobaciones separadas. Actualizar y borrar reflejó los
cambios en la onda; al cambiar a otra sesión desaparecieron. Al recargar el TXT
con línea duplicada y otra modificada, desaparecieron las marcas ambiguas o
sin línea. Captura visual de la onda comprobada. No sustituye la validación del
usuario. Context7 y el MCP de Blazor Blueprint no estaban disponibles; se
consultó la documentación oficial de Blazor y se reutilizaron botones existentes.

**Revisión posterior de iconos:** compilación de la solución con salida aislada
sin errores ni advertencias; la salida habitual estaba bloqueada por Visual Studio
y los procesos API/UI en ejecución. Pendiente comprobar visualmente los nuevos
tooltips y sus acciones con el navegador y la biblioteca del usuario. Context7
consultado para Blazor; el servidor MCP de Blueprint no estaba disponible.

**Corrección visual comprobada por el agente:** compilación aislada sin errores
ni advertencias. En navegador con una sesión sintética se comprobaron filas
con y sin marca: iconos contiguos y alineados, también con un tracklist de
260 px de ancho. Crear, sustituir y borrar una marca siguió funcionando.
Queda pendiente la comprobación visual y con teclado del usuario.

## F6.1: Docker en Ubuntu (PR #22; validada y mergeada)

El 15/11/2026 el usuario indica: «El despliegue en docker ha funcionado
correctamente» y confirma: «todos los checklist han pasado correctamente».
Después autoriza el merge y pide parar: «Todo ok, mezcla el PR pero no
continúes a la siguiente fase». Consultar el estado real del PR en GitHub.

Tres servicios: PostgreSQL 17 nuevo, API con FFmpeg y UI con proxy de audio.
Solo UI publica el puerto 5050, configurable con `UI_PORT`. No modifica la BD
del NAS ni importa sus escuchas; al principio, el nuevo historial está vacío.
Visual Studio 2026 sigue usando el perfil **DJ Tracks (Api + UI)** y sus URLs
habituales 5050/5247; detener esa ejecución antes de usar el mismo puerto en Docker.

### Preparación y arranque en Ubuntu Server

Requiere Docker Engine y plugin Docker Compose instalados según la
[documentación de Ubuntu de Docker](https://docs.docker.com/engine/install/ubuntu/),
Git, acceso al repositorio y las carpetas de música montadas en el host.
Los comandos de esta sección son para Linux, no PowerShell.

1. Obtener la rama `fase/f6-1-docker` del PR en el servidor. Si las bibliotecas
   están en el NAS, montarlas primero en Ubuntu y comprobar que el montaje
   está activo y contiene la música esperada. No arrancar con el directorio
   vacío que pueda quedar bajo un montaje de red fallido. Los contenedores
   no montan SMB/NFS ni reciben sus credenciales.
2. Elegir carpetas de host para Tracks, Sessions, Remember y playlists.
   Tracks/Sessions conservan sus dos niveles; Remember contiene exactamente
   `Cortas` y `Largas`. Linux distingue mayúsculas/minúsculas.
   Para una carpeta de playlists **nueva**, se puede preparar:

   ```bash
   sudo install -d -o 1654 -g 1654 -m 0770 /srv/dj-tracks/Playlists
   ```

   Las tres bibliotecas solo requieren lectura y recorrido para UID 1654;
   playlists requiere escritura también sobre sus M3U existentes. Revisar ACL
   del NAS y opciones del montaje si procede; no ejecutar `chmod 777` sobre la
   biblioteca ni cambiar recursivamente el propietario de la música.
3. En la raíz del checkout:

   ```bash
   docker version
   docker compose version
   cp .env.example .env
   chmod 600 .env
   openssl rand -hex 32
   ```

   Editar `.env`: las cuatro variables `*_PATH` son rutas absolutas del
   **host Ubuntu**, deben existir. Pegar los 64 caracteres hexadecimales
   generados como `POSTGRES_PASSWORD`, sin espacios ni punto y coma. `UI_PORT`
   vale 5050 por defecto. No guardar `.env` en Git ni compartir su contenido.
   No usar `docker compose config` sin `--quiet` en informes: imprime secretos.
4. Construir y arrancar:

   ```bash
   docker compose config --quiet
   docker compose up -d --build
   docker compose ps
   docker compose logs --tail=80 api ui
   ```

   Esperar `db` saludable y el mensaje de migración correcta de la API.
   Los bind mounts ausentes deben impedir el arranque en vez de crearse vacíos.
   Abrir `http://IP_DEL_SERVIDOR:5050/settings` desde un equipo de la LAN/VPN
   (sustituir puerto si cambió). Las rutas que se guardan **en la aplicación**
   son las del contenedor, no las del host:

   | Campo | Ruta |
   |---|---|
   | Tracks | `/music/Tracks` |
   | Sessions | `/music/Sessions` |
   | Remember | `/music/Remember` |
   | Playlists | `/music/Playlists` |

   Guardar y pulsar «Probar conexión»: debe conectar y mostrar la migración
   inicial aplicada, sin pendientes. API/BD no publican 5247/5432 en el host.
   No usar `localhost`, una letra de unidad Windows ni `api` en el navegador
   de otro equipo. Único acceso público: la URL de UI.

### Datos, compatibilidad y operación

- Los ajustes y ondas se conservan en `api-data`; escuchas en `statistics`;
  claves de Blazor en `ui-keys`; M3U en la carpeta de host elegida. El nombre de
  proyecto Compose predeterminado es `dj-tracks`: cambiarlo crea otro conjunto
  de volúmenes. No equivale a migrar la base de datos del NAS.
- Las playlists M3U relativas son portables **si conservan la relación de
  carpetas**. En el contenedor Tracks/Remember/Playlists son carpetas hermanas.
  Trabajar primero con copias: rutas absolutas Windows, diferencias de
  mayúsculas o una distribución distinta requieren adaptar las rutas de los
  M3U copiados. No hay conversión automática de esas rutas ni de ajustes
  Windows. No sobrescribir los originales para esta validación.
- La vigilancia y el reescaneo siguen siendo los de F4.4. Si el montaje de
  red no notifica cambios, el índice se actualiza con el respaldo horario;
  regenerar una automática fuerza el reescaneo inmediato. Recargar la
  pantalla no fuerza por sí solo un escaneo del NAS.
- `docker compose restart` reinicia sin borrar datos; `docker compose down`
  elimina contenedores/red pero conserva los volúmenes. Para actualizar,
  comprobar copias de seguridad y ejecutar `docker compose up -d --build`.
  **No utilizar `down -v`, `volume prune` ni borrar los volúmenes** si se
  quieren conservar datos. La cola/circuito de UI se pierde al reiniciarla,
  igual que en Visual Studio; las playlists y escuchas no.
- Antes de actualizar, respaldar los M3U, ajustes/ondas, claves privadas y BD.
  Para un dump PostgreSQL, redirigir fuera del repositorio:

  ```bash
  docker compose exec -T db pg_dump -U djtracks -d djtracks > /ruta/privada/estadisticas.sql
  ```

  Proteger también los backups y `.env`. Cambiar solo `POSTGRES_PASSWORD` en
  `.env` **no cambia** la contraseña de un volumen PostgreSQL ya inicializado:
  rotarla en PostgreSQL y después actualizar el entorno/recrear la API.
- Despliegue HTTP sin autenticación, solo LAN/VPN. No abrir el puerto al
  exterior ni publicar API/BD. TLS/autenticación no se añaden en esta fase.

### Checklist validada por el usuario

- [x] **Arranque Ubuntu:** construir/arrancar con carpetas de prueba; `db`
  saludable, migración aplicada y «Probar conexión» sin pendientes.
  Solo UI tiene puerto publicado; entrar desde otro equipo de la LAN/VPN.
- [x] **Bibliotecas y rutas:** guardar las cuatro rutas de contenedor y
  navegar por Tracks, Sessions y Remember; tags y tracklist se mantienen.
  Música de solo lectura y playlists escribibles para UID 1654.
- [x] **Audio de mismo origen:** reproducir las tres bibliotecas desde otro
  equipo; suena sin resolver el nombre interno `api`. Buscar en el audio
  funciona con respuestas Range/206; onda progresiva/cacheada y carátula
  siguen disponibles. Revisar una sesión larga y controles de cola/volumen.
- [x] **Playlists:** crear/editar manual y automática en carpeta de prueba;
  M3U visible en host, carga sin duplicados ni interrupción. Añadir una copia
  MP3 válida y recargar la automática cuando el índice se haya actualizado
  refleja el cambio (regenerar si el NAS no avisa); sin recargar no
  cambia sola la pantalla ni la cola. Verificar compatibilidad de M3U copiados.
- [x] **Escuchas y persistencia:** escuchar al menos 30 segundos, comprobar
  Inicio y recrear con `docker compose up -d --force-recreate`. Ajustes,
  playlists, ondas y escuchas permanecen; cola/circuito no se conservan.
- [x] **Regresión Visual Studio:** detener Compose si usa 5050; arrancar
  perfil DJ Tracks (Api + UI) en VS 2026, UI 5050/API 5247. Biblioteca,
  reproducción/seek/onda y prueba de conexión a la BD de desarrollo siguen
  funcionando sin activar el proxy ni alterar sus user-secrets.

### Comprobaciones del agente y límites

- `dotnet build DjTracks.slnx`: 0 errores y advertencias; imágenes API/UI
  construidas y ejecutadas como Linux con .NET 10 y FFmpeg. Compose aislado
  `djtracks-f61-check`, UI en 5153, sin modificar contenedores preexistentes.
  Sin tests nuevos ni cambios de esquema o del registro de escuchas.
- La primera publicación de UI no incluía `_framework/blazor.web.js` y la
  página solo se renderizaba sin interactividad. Corregido el Dockerfile para
  publicar/restaurar con los componentes Razor presentes; reconstrucción
  verificada con script disponible, circuito Blazor y formularios funcionando.
- PostgreSQL nuevo saludable; migración inicial aplicada automáticamente,
  «Probar conexión» muestra una aplicada y ninguna pendiente. Guardado de
  las cuatro rutas de contenedor desde el navegador correcto.
  Solo UI tiene puerto publicado; la ruta pública `/api/stats/dashboard`
  devuelve 404, no retransmite la API de estadísticas.
- API/UI ejecutan como UID 1654. Bibliotecas montadas en solo lectura y
  playlists escribibles. Origen bind **Linux** inexistente rechazado por
  Docker sin crear el directorio. Docker Desktop sí llegó a crear una ruta
  Windows inexistente pese a `create_host_path: false`; no asumir que esta
  protección sustituye a verificar los montajes reales del NAS en Ubuntu.
- MP3 sintéticos propios: Tracks 1, Sessions 1 y Remember 2. Streaming
  Range por UI en las tres bibliotecas devuelve 206; bytes 128–255 de Tracks
  coinciden exactamente con el MP3 original (128 bytes) y un rango fuera
  del archivo devuelve 416.
- Navegador: el audio de Tracks usa `/api/streaming/...` del mismo origen;
  reproducción silenciada de 36 segundos, sin error, con avance de tiempo y
  onda. Se registra una escucha tras 30 segundos, solo en la BD de prueba.
  Onda Remember: 65 bloques NDJSON hasta completar; segunda lectura desde
  caché: un bloque completo con 1024 valores. Sin modificar algoritmo/escala.
- Manual creada con una canción y automática con tres desde sus modales;
  los dos M3U aparecen en la carpeta de host. Tras recrear **los tres
  contenedores**, hashes de ajustes, ondas, claves y M3U coinciden y sigue
  existiendo la escucha. Inicio muestra 1/1/2 MP3, dos playlists y una escucha;
  la cola se vacía al reiniciar UI, como corresponde al estado de circuito.
- API/UI locales aisladas en 5353/5154 con los binarios Debug compilados:
  navegador interactivo, reproducción sintética silenciada con avance y URL
  absoluta `http://localhost:5353/api/streaming/...`; ruta de proxy en UI: 404.
  Estadísticas desactivadas para no escribir en la BD de desarrollo.
- Servicios locales detenidos. Contenedores, imágenes, volúmenes exclusivamente
  sintéticos, credencial temporal y fixtures de esta comprobación retirados;
  contenedores preexistentes y cachés de música del usuario conservados.
- El agente no ha desplegado en Ubuntu/NAS real ni escuchado audio físico; VPN,
  permisos/montajes reales y sesiones largas fueron comprobaciones pendientes
  del usuario en la entrega; este confirmó después toda la checklist. La BD
  del NAS y sus user-secrets no se han modificado por el agente.

## F5.2: dashboard de Inicio (PR #21; validada globalmente por el usuario)

Confirmación del 12/11/2026: «todo ok, continua». Sustituye el estado pendiente
de la entrega de abajo, autoriza integración y continuación con F6.1,
sin atribuir comprobaciones individuales adicionales.

Inicio deja de mostrar el marcador de F5.2 e incorpora los recuentos de MP3 de
Tracks/Sessions/Remember y playlists manuales/automáticas, total de escuchas,
archivos diferentes y listas de más/últimas reproducidas. Selector confirmado:
últimos 7 días, 30 días (inicial) o todo el historial; hasta 10 entradas por
lista. El período afecta solo a las escuchas, no al tamaño de la biblioteca.
Se actualiza al abrir Inicio o pulsar «Volver a cargar»; no hay polling.

Las más reproducidas agrupan por biblioteca y ruta relativa, con los últimos
metadatos registrados. Orden por número de escuchas descendente, última fecha
descendente y biblioteca/ruta; eventos de igual fecha se desempatan por ID.
Las últimas son eventos individuales, pudiendo repetirse un archivo.
Se conservan referencias históricas aunque el MP3 haya desaparecido o cambiado
de nombre. Las fechas y el intervalo móvil de 7/30 días se muestran en UTC.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en
`fase/f5-2-dashboard`, perfil **DJ Tracks (Api + UI)** y F5.
Reiniciar API/UI y recargar completamente. Inicio:
`http://localhost:5050/`; API: `http://localhost:5247`.
Conservar `ConnectionStrings:Statistics` en user-secrets de la API y las
cuatro rutas de `/settings`. La migración de F5.1 debe estar aplicada y la BD
tener escuchas cualificadas para mostrar listas; F5.2 no añade migraciones.
Remember requiere Cortas/Largas; para comprobar altas/bajas, usar copias de MP3
y carpetas de prueba, sin mover ni borrar música real.

- [ ] **Inicio y períodos:** inicialmente «Últimos 30 días». Cambiar a 7 días
  y todo el historial actualiza totales/listas e intervalo UTC; los recuentos
  de biblioteca/playlists no cambian por el selector. No aparecen fechas
  futuras. Si todos los registros son recientes, los tres resultados pueden
  coincidir; si no hay registros en el período, se muestran cero escuchas
  y mensajes de listas vacías, no un fallo de conexión.
- [ ] **Ranking:** escuchar dos veces un archivo durante al menos 30 segundos
  por reproducción y una vez otro; volver a Inicio o cargar. El primero suma
  dos escuchas y aparece antes del segundo. Se agrupa por biblioteca/ruta,
  no por título: canciones con el mismo título de bibliotecas/rutas distintas
  no se fusionan. Máximo 10 archivos; desempate por última escucha y referencia.
  Los tags del ranking corresponden a su último evento del período.
- [ ] **Últimas y SQL:** las últimas escuchas están ordenadas de más reciente
  a más antigua, con fechas UTC y máximo 10 eventos; un mismo MP3 puede repetirse.
  Contrastar en pgAdmin contra `playback_events` (consulta orientativa abajo).
  Un registro de un archivo retirado permanece en las listas históricas;
  no hay botones de reproducción de referencias históricas.
- [ ] **Recuentos y recarga:** comparar Tracks, MP3 de Sessions y Remember con
  las estructuras de carpetas configuradas. Sessions cuenta archivos, no
  carpetas; Remember incluye Cortas/Largas, y no se cuentan otros niveles.
  Playlists distingue M3U manuales/automáticas. Con copias, añadir un MP3
  válido o crear una playlist no cambia sola la pantalla; «Volver a cargar»
  actualiza los recuentos. El endpoint de resumen no regenera M3U; el lateral
  mantiene su comportamiento de playlists vivas de F4.4 al iniciar el layout.
- [ ] **Errores y recuperación:** con PostgreSQL inaccesible, se muestra un error
  de estadísticas con enlace a Configuración, no cero escuchas; los resúmenes
  de biblioteca/playlists siguen disponibles. Una ruta inaccesible o una
  categoría Remember ausente falla solo en su tarjeta, sin fingir cero ni
  ocultar las demás. Restaurar y volver a cargar recupera los datos.
- [ ] **Audio e interfaz:** navegar a Inicio, cambiar período y volver a cargar
  con audio sonando conserva cola/posición y no registra escuchas por consultar.
  Revisar ambos temas y móvil/escritorio; selector, tarjetas, listas y enlaces
  deben ser legibles y no desbordar horizontalmente. No repetir fases anteriores
  salvo comprobar aquí la continuidad de audio y navegación.

En pgAdmin, para comparar el ranking de los últimos 7 días:

```sql
SELECT "Library", "RelativePath", COUNT(*) AS escuchas,
       MAX("PlayedAtUtc") AS ultima
FROM public.playback_events
WHERE "PlayedAtUtc" >= NOW() - INTERVAL '7 days'
  AND "PlayedAtUtc" <= NOW()
GROUP BY "Library", "RelativePath"
ORDER BY escuchas DESC, ultima DESC, "Library", "RelativePath"
LIMIT 10;
```

Cambiar a `30 days` o quitar el límite inferior para los otros períodos.
Comparar dentro de un margen razonable: `NOW()` de pgAdmin no es el instante
exacto de corte que devuelve `untilUtc` del endpoint. Endpoints nuevos:
`GET /api/stats/dashboard?days=7|30` (sin `days`, todo),
`GET /api/library/summary?library=Tracks|Sessions|Remember` y
`GET /api/playlists/summary`.

### Comprobaciones del agente y límites

- `dotnet build DjTracks.slnx`: 0 errores y advertencias; `git diff --check`
  correcto. Sin tests nuevos, cambios de paquetes, migraciones ni Docker.
  Context7 consultado para agregaciones/GroupBy de EF Core. Se reutilizan
  tarjetas/select de Blueprint; su MCP no está expuesto entre las herramientas
  disponibles de esta sesión.
- API/UI aisladas en 5350/5351 y 5152. MP3 sintéticos propios y ajustes fuera
  del repositorio: Tracks 2 (incluida extensión `.MP3`), Sessions 1 y Remember 2,
  una playlist manual y una automática. Archivos fuera del nivel admitido
  ignorados. Resumen M3U comparado por hash antes/después: sin escritura ni
  regeneración de una automática cuyo snapshot estaba vacío.
- Parámetros de período no admitidos y parámetro `library` ausente/desconocido:
  HTTP 400. Sin conexión de estadísticas configurada: HTTP 503 explícito.
  Categoría Remember retirada en la fixture: 404 mientras Tracks sigue
  respondiendo; restaurar recupera su recuento.
- Con la configuración de Desarrollo existente, PostgreSQL respondió HTTP 200
  a las consultas de 7 días, 30 días y todo el historial. Agregación y metadatos
  ejecutados por Npgsql/EF contra el evento disponible: una escucha y un archivo
  en cada período, una entrada en cada lista. No se leyeron ni mostraron
  credenciales y no se insertaron/modificaron escuchas para las comprobaciones.
- Navegador: datos reales de estadísticas y resúmenes sintéticos visibles;
  cambiar a 7 días modifica el intervalo UTC. Capturas revisadas de listas y
  tarjetas, incluido iframe con viewport real de 390 px: una columna en móvil
  y sin desbordamiento horizontal. Modo claro revisado con estadísticas
  desactivadas: las cuatro tarjetas de resumen siguen disponibles y se muestra
  el error de conexión con enlace a Configuración, sin falsas listas vacías.
  No equivale a probar un dispositivo móvil
  físico ni sonido real.
- No había un corpus de más de diez archivos ni escuchas antiguas en los
  límites temporales: ranking con repetidos/empates, truncado de listas grandes,
  cambios de tags y bordes de 7/30 días quedan en la checklist del usuario.
  Los recuentos son una lectura al cargar, no un índice sincronizado en pantalla;
  NAS/red y audio reales también requieren confirmación del usuario.
- Servicios y fixtures temporales de esta comprobación detenidos y retirados.

## F5.1: PostgreSQL y registro de reproducciones (PR #20; validada globalmente por el usuario)

Confirmación del 12/11/2026: «Todo Ok, continúa», incluida la revisión de
conexión en Configuración. Sustituye los estados pendientes de la entrega
histórica de abajo; no atribuye pruebas individuales adicionales.

La reproducción genera un evento al llegar a 30 segundos efectivos de escucha
por pista: pausar/reanudar conserva el progreso; los saltos no cuentan y las
pistas de menos de 30 segundos no se registran. El evento guarda biblioteca,
ruta relativa, nombre de fichero, tags visibles y fecha UTC en PostgreSQL.
La migración se intenta al arrancar en segundo plano. Sin conexión configurada
o disponible, la API/reproductor siguen arrancando; al fallar el registro, la
UI muestra un aviso y el audio continúa.

### Arranque y checklist del usuario

Abrir `DjTracks.slnx` en Visual Studio 2026 (.NET 10), rama
`fase/f5-1-estadisticas-reproducciones`, seleccionar el perfil
**DJ Tracks (Api + UI)** y pulsar F5. UI: `http://localhost:5050`;
API: `http://localhost:5247`. PostgreSQL solo se usa para estadísticas.
No se incluyen credenciales en el repositorio. Para Desarrollo, configurar
un secreto local con la cadena de conexión propia:

```powershell
dotnet user-secrets set "ConnectionStrings:Statistics" "Host=<servidor>;Database=djtracks;Username=<usuario>;Password=<contraseña>" --project src\DjTracks.Api
```

La API ya declara el ID de user-secrets `dj-tracks-api-local`. No compartir ni
añadir la cadena real a archivos versionados o mensajes.

- [ ] **Sin PostgreSQL:** borrar temporalmente el secreto local (o probar en
  un perfil sin la variable de conexión) y arrancar. La API y la UI deben
  iniciar; el log indica que estadísticas están desactivadas. Reproducir
  durante 30 segundos: aparece un aviso de guardado, pero el audio no se para.
  Volver a configurar el secreto después de esta comprobación.
- [ ] **Migración:** con el secreto propio configurado y PostgreSQL accesible,
  reiniciar el perfil. El log confirma la migración y PostgreSQL contiene
  `playback_events` con índices de fecha y biblioteca/ruta. No debe aparecer
  la cadena de conexión en logs.
- [ ] **Umbral y datos:** reproducir un MP3 de más de 30 segundos. Al superar
  el umbral debe aparecer una sola fila nueva con biblioteca/ruta, nombre,
  título/artista si existen y hora UTC. Comprobarla, por ejemplo, con:
  `SELECT "EventId", "Library", "RelativePath", "PlayedAtUtc" FROM playback_events ORDER BY "PlayedAtUtc" DESC LIMIT 20;`.
- [ ] **Pausa, reanudación y saltos:** escuchar aproximadamente 15 segundos,
  pausar un rato y reanudar hasta superar 30 segundos efectivos: se registra
  una fila. En otra pista, saltar hacia delante no debe alcanzar el umbral por
  sí mismo; solo cuenta el tiempo escuchado efectivamente.
- [ ] **Pista corta:** reproducir una pista que termine antes de los 30 segundos;
  no debe producir fila, incluso si llega al final.
- [ ] **Fallo de PostgreSQL:** con API y UI en marcha, dejar inaccesible la BD y
  escuchar otra pista hasta el umbral. El aviso debe indicar que no se guardó,
  sin detener/interrumpir el audio ni mostrar una confirmación falsa.
- [ ] Probar Tracks, Sessions y Remember: cada biblioteca debe generar la
  referencia relativa correcta. Una nueva selección/reproducción cualificada
  genera su propio evento, sin duplicados por los eventos `timeupdate`.

### Comprobaciones del agente y límites

- `dotnet tool restore`: `dotnet-ef` 10.0.4 restaurado y alineado con
  `Microsoft.EntityFrameworkCore.Design` y runtime EF Core 10.0.4.
- `dotnet build DjTracks.slnx`: correcto, 0 errores y 0 advertencias.
- `dotnet-ef migrations list` reconoce `20261112095729_InitialStatistics`.
  La conexión local `localhost:5432` no está disponible, así que EF no pudo
  determinar migraciones aplicadas. No se validaron migración ni escritura
  contra PostgreSQL real, ni se consultaron secretos del usuario.
- Sin pruebas nuevas, conforme a las instrucciones del proyecto. Pendientes
  del usuario: configuración segura de la conexión, migración y checklist
  funcional con PostgreSQL, pistas y audio reales.

### Revisión del 12/11/2026: comprobar PostgreSQL desde Configuración

Petición del usuario: comprobar en pgAdmin que la migración se aplicó y añadir
un endpoint y un apartado de prueba de conexión en Configuración.

`GET /api/stats/connection` usa exclusivamente la conexión configurada en la API.
Abre la conexión y lee el historial EF; devuelve listas `appliedMigrations` y
`pendingMigrations`. No crea bases, migra ni escribe reproducciones. Una conexión
correcta con pendientes no se presenta como migración completada. Falta de
configuración, conexión fallida o lectura denegada del historial devuelven 503
con mensaje seguro, sin cadena de conexión ni credenciales. Espera máxima de
10 segundos mediante cancelación; no hay reintentos silenciosos.

Arranque: Visual Studio 2026 (.NET 10), perfil **DJ Tracks (Api + UI)**,
API `http://localhost:5247`, UI `http://localhost:5050/settings`.
La conexión del NAS se configura en user-secrets de la API, como arriba.
Reiniciar ambos proyectos y recargar completamente después de actualizar.

Checklist nueva (pendiente del usuario):

- [ ] En Configuración, sección **Base de datos de estadísticas**, pulsar
  **Probar conexión**: aparece el indicador de carga y el botón se desactiva.
  Con PostgreSQL disponible e historial actualizado, muestra conexión correcta,
  cero pendientes y `20261112095729_InitialStatistics` entre las aplicadas.
- [ ] Abrir `http://localhost:5247/api/stats/connection`: devuelve HTTP 200 y
  los identificadores aplicados/pendientes, sin credenciales. Con una base de
  pruebas que tenga migraciones pendientes, debe mostrarlas como pendientes,
  no aplicarlas. La migración automática al arrancar puede completar el esquema
  antes de consultar: no deshacer una migración ni borrar tablas reales para
  fabricar esta situación.
- [ ] Sin configuración o con BD inaccesible, probar de nuevo: mensaje explícito
  de error en esta sección, sin resultado correcto anterior ni bloqueo del botón.
  Restaurar conexión/reiniciar y repetir recupera el resultado. No deben cambiar
  rutas sin guardar, tema, cola o audio por pulsar el botón.
- [ ] Revisar el nuevo apartado en escritorio/móvil y modos claro/oscuro.

En **pgAdmin**, abrir la base indicada por `Database` en el secreto de la API,
no una base distinta del mismo servidor. Actualizar **Schemas → public → Tables**:
deben existir `playback_events` y `__EFMigrationsHistory`.
En **Query Tool**:

```sql
SELECT "MigrationId", "ProductVersion"
FROM public."__EFMigrationsHistory"
ORDER BY "MigrationId";
```

Resultado esperado: `20261112095729_InitialStatistics`, versión EF `10.0.4`.
Si no aparece el historial, revisar que se usa la misma base y el log de arranque.
La fila confirma el historial aplicado, no que la tabla se haya mantenido intacta
después de cambios manuales. Abrir **playback_events → Columns** para comprobar
sus columnas, e **Indexes** para ver los índices. Una tabla inicialmente vacía
es normal: no se inserta ninguna fila hasta una escucha cualificada.

Comprobaciones del agente de esta revisión:

- Compilación completa correcta, 0 errores y advertencias; sin tests nuevos.
  Context7 consultado para apertura de conexión e historial EF. Se reutilizan
  los componentes Blueprint existentes; su servidor MCP no está expuesto entre
  las herramientas disponibles de esta sesión.
- API aislada sin user-secrets: conexión ausente y PostgreSQL inaccesible
  devuelven 503 con mensajes diferenciados; ajustes siguen respondiendo 200.
  Respuestas sin servidor, usuario ni cadena de conexión de la fixture.
- Navegador con API aislada: ambos errores aparecen en la nueva sección y el
  botón vuelve a estar habilitado. Un cambio de ruta sin guardar se conserva
  tras repetir la prueba. Capturas de escritorio revisadas en claro y oscuro,
  sin desbordamiento horizontal. No se comprobó reproducción con audio real
  ni viewport móvil en esta revisión.
- PostgreSQL real, éxito con migraciones aplicadas/pendientes y permisos de
  escritura siguen pendientes del usuario. La prueba solo certifica conexión
  e historial; no garantiza permisos de INSERT ni detecta cambios manuales.
- Se mantiene pendiente toda la checklist original de F5.1. No hace falta
  repetir fases previas; esta revisión no cambia el cómputo de escuchas.

## F4.4: playlists vivas (validada globalmente por el usuario)

Índice en memoria sin tags, watcher con agrupación de eventos y reescaneo
horario de respaldo. Listar, abrir y cargar una automática resuelven sus filtros
y actualizan el M3U solo si cambian las referencias. Guardar filtros/regenerar
fuerza reescaneo inmediato. La pantalla abierta no cambia sola y no se modifica
la cola ya cargada ni el audio. Las manuales mantienen su comportamiento.
Un año desaparecido deja cero coincidencias conservando el filtro; una raíz
desconectada o una categoría Remember ausente dan error sin vaciar el M3U.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en
`fase/f4-4-playlists-vivos`, perfil **DJ Tracks (Api + UI)** y F5.
Reiniciar API/UI y recargar completamente. UI
`http://localhost:5050/playlists`, API `http://localhost:5247`.
En `/settings`, configurar las cuatro rutas existentes; Playlists necesita
lectura/escritura. Tracks: `Año\Estilo\MP3`; Remember: `Cortas` y `Largas`.
FFmpeg en PATH o `Waveform__BinaryFolder` para ondas. Sin BD ni Docker.
Para altas/bajas, desconexiones y cambios de rutas, usar solo carpetas y MP3
de prueba, con copia de sus M3U; no mover ni borrar música real.

- [ ] **Altas:** crear una automática con años/estilos conocidos. Copiar un
  MP3 que cumpla filtros mientras permanece abierta: no cambia sola. Pulsar
  «Volver a cargar playlists» o salir y volver a abrirla: aparece la canción,
  se actualizan detalle/contador/lateral y su ruta en M3U, sin duplicados.
- [ ] **Bajas y renombrados:** con copias, borrar un MP3 no activo y renombrar
  otro; recargar retira la baja y sustituye el nombre anterior en pantalla/M3U.
  Retirar un año da cero coincidencias de ese año sin perder el filtro;
  restaurarlo y recargar recupera sus canciones. Remember incluye altas/bajas
  de Cortas y Largas solo si está seleccionado; no incluye Sessions.
- [ ] **Cola y manuales:** con audio sonando y la automática ya encolada,
  repetir altas/bajas y recargar: mismo audio/posición avanzando y misma cola.
  Cargar añade solo las coincidencias que faltan al final; repetir añade cero.
  Una cola vacía no empieza a sonar al cargar. Una manual no cambia por eventos.
- [ ] **M3U y persistencia:** abrir/recargar sin cambios no reescribe su M3U;
  los filtros, nombre e ID persisten tras reiniciar API/UI. Solo existe M3U,
  no JSON adicional. Abrir el M3U actualizado en un reproductor externo
  resuelve sus rutas; ese reproductor no regenera filtros por su cuenta.
- [ ] **Errores y recuperación:** desconectar la raíz de prueba o retirar una
  categoría Remember requerida, y recargar: error visible, M3U previo intacto
  y cola sin cambios. Restaurar y recargar recupera la automática. Sin Remember
  seleccionado, su indisponibilidad no bloquea la automática de Tracks.
- [ ] **Cambiar rutas:** con automáticas de prueba y conservando la carpeta
  Playlists, guardar otras raíces Tracks/Remember: al abrir se reconstruyen
  desde filtros con las nuevas canciones, sin reproducir rutas antiguas.
  Restaurar rutas recupera las coincidencias originales. Las manuales con
  rutas antiguas siguen exigiendo bibliotecas compatibles; apartar sus M3U
  de prueba durante esta comprobación para no bloquear el catálogo.
- [ ] **Respaldo de red:** si el NAS no notifica eventos, esperar el reescaneo
  horario y volver a cargar; las coincidencias se actualizan. «Editar filtros
  y regenerar» fuerza un reescaneo sin esperar la hora. Revisar logs ante
  fallos del watcher; no se promete detección instantánea de redes sin avisos.
- [ ] **Interfaz:** revisar los avisos de automática viva y el modal en
  escritorio/móvil, claro/oscuro; botones y textos accesibles. Editar filtros,
  renombrar, borrar y manuales mantienen las reglas de F4.3.

### Comprobaciones del agente y límites

- `dotnet build DjTracks.slnx`: 0 errores y 0 advertencias; `git diff --check`
  correcto. Sin tests nuevos.
  Context7 consultado para FileSystemWatcher/BackgroundService; MCP Blueprint
  para el marcado. No cambios de paquetes, BD, Docker ni reproductor.
- API/UI aisladas en 5347/5150, MP3 sintéticos propios y ajustes fuera del
  repositorio. Altas/bajas/renombrados, Remember, `.MP3` mayúscula, alias y
  filtros/orden comprobados por HTTP/disco. Evento observado en log antes de
  consultar; M3U permanece intacto hasta la consulta y las lecturas sin
  cambios no lo reescriben. Ocho consultas concurrentes sin pérdidas/repetidos.
- Raíz inaccesible y categoría Remember ausente devuelven 503 sin guardar
  resultados vacíos/parciales; recuperación comprobada. Año eliminado y
  restaurado conserva filtros; una automática solo Tracks no depende de
  Remember. Cambio de raíces con la misma carpeta M3U reconstruye referencias
  y restaurarlas recupera las originales. Manuales sin cambios por eventos;
  edición individual de automáticas rechazada y metadatos corruptos protegidos.
- Comprobación temporal del índice/worker reales: desactivar eventos y añadir
  archivo deja la caché estable; forzar reescaneo recupera el cambio. Inyectar
  un error de overflow recrea el watcher y detecta un alta posterior. Cambio
  de configuración, cancelación y parada del worker comprobados.
  **No se esperó una hora real**: se ejecutó la misma operación de reescaneo
  que invoca el timer horario. NAS/SMB real pendiente del usuario.
- Navegador integrado con audio sintético: alta mientras está abierta no
  cambia la pantalla; recargar pasa de cinco a seis y vuelve a cinco tras
  la baja, manteniendo el mismo elemento audio, tiempo avanzando y cola de
  cinco. Cargar de nuevo añade cero. Raíz desconectada muestra error en la
  página; restaurar y recargar recupera el detalle sin vaciar la cola.
- Vista de escritorio de 1440 px: recargar actualiza también el contador del
  lateral de cinco a seis. Capturas inspeccionadas de escritorio y viewport
  real de 390 px en iframe: avisos y modal legibles, claro/oscuro y sin
  desbordamiento horizontal; el modal conserva sus filtros.
- En una primera pasada hubo un 503 por bloqueo de Windows al reemplazar
  el M3U (`UnauthorizedAccessException`); el anterior quedó intacto y reintentar
  funcionó. Corridas completas posteriores sin reproducirlo. No se ocultó
  el fallo ni se añadieron reintentos silenciosos en producción.
- Pendientes del usuario: música/sonido reales, NAS/red y espera horaria real,
  reproductor externo, teclado/lector de pantalla y dispositivos/temas.
  Si se pierde un evento sin error, se recupera con el respaldo horario o
  regeneración explícita. Una API por carpeta; sin sincronización de pantalla
  entre circuitos ni coordinación con editores externos.
- API/UI de comprobación detenidas; fixtures, MP3/caché sintéticos y programas
  temporales retirados. Configuración y música del usuario sin tocar.

## F4.3: playlists automáticas (validada globalmente por el usuario)

Confirmación del 03/11/2026: «todo ok, continua». Aceptación global y
autorización de integración/continuación con F4.4. Las casillas se conservan
como registro de alcance, sin afirmar pruebas individuales no detalladas.

Modal «Generar playlist automático» con nombre, Año y Estilo completo
multiselección, e Incluir Remember. Genera todas las coincidencias sin límite
ni selección aleatoria: OR por campo, AND entre campos, vacío = todos.
Remember incluye Cortas y Largas, sin año/estilo; Sessions queda excluida.
`Night Intrumental` se filtra como `Night Instrumental`, sin renombrar carpetas.
Tracks por año descendente, estilo/fichero ascendentes; después Remember por
categoría (Cortas, Largas) y fichero ascendente.

Un M3U por playlist, con filtros en `#DJTRACKS-AUTO-V1:` y canciones `#EXTINF`
+ ruta relativa (absoluta solo entre unidades). Sin JSON adicional. Solo se
modifican las canciones editando filtros y regenerando; se sustituyen todas
las entradas conservando ID/nombre. Se puede renombrar, borrar, reproducir o
cargar en cola como las manuales. En aquella entrega abrir/recargar conservaba
el snapshot; F4.4, descrita arriba, sustituye ese comportamiento por resolución
viva contra índice.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en
`fase/f4-3-automaticos`, perfil **DJ Tracks (Api + UI)** y F5.
Reiniciar API/UI y recargar completamente. UI
`http://localhost:5050/playlists`, API `http://localhost:5247`.
En `/settings`, configurar las cuatro rutas existentes; Playlists debe permitir
lectura/escritura. Tracks contiene `Año\Estilo\MP3` y Remember `Cortas`/`Largas`.
Usar al menos dos años/estilos y ambas categorías para comprobar combinaciones.
FFmpeg en PATH o `Waveform__BinaryFolder` para ondas. Sin BD ni Docker.
Para provocar errores o altas/bajas, usar exclusivamente copias/datos de prueba.

- [ ] **Crear y cancelar:** «+» en Playlists automáticos del lateral, o
  «Generar playlist automático» en `/playlists` sin lateral, abre el modal.
  Cancelar/Escape no crean nada; reabrir descarta cambios. Nombre vacío o
  repetido muestra error dentro, sin cerrar ni alterar las existentes.
- [ ] **Filtros:** seleccionar dos años y dos estilos completos genera su
  intersección por campos/unión de alternativas. Vaciar un campo incluye
  todos sus valores. Incluir Remember añade todas las Cortas/Largas sin
  aplicarles año/estilo. No hay Sessions ni duplicados. Revisar orden y alias
  Night; sin coincidencias, playlist vacía explícita con filtros conservados.
- [ ] **M3U y persistencia:** en la carpeta Playlists aparece solo su `.m3u`,
  con filtros, `#EXTINF` y rutas relativas. Reiniciar API/UI y recargar conserva
  nombre, filtros y canciones; abrir en un reproductor externo resuelve los MP3.
- [ ] **Regenerar:** abrir Editar filtros y regenerar recupera las selecciones.
  Cancelar conserva filtros/entradas; guardar los sustituye y actualiza
  contador/resumen/lateral sin cambiar ID/nombre. Con datos de prueba, añadir
  o borrar un MP3 no cambia la playlist al abrir/recargar; regenerar sí.
- [ ] **Cola y edición:** con audio sonando, cargar añade solo las canciones
  que faltan al final, sin reiniciar audio; repetir añade cero. Cola vacía
  no inicia audio. Regenerar no modifica la cola ya cargada. Reproducir/encolar
  una fila funciona; no hay Quitar ni se ofrece la automática como destino
  en Añadir a playlist. Las manuales siguen permitiendo añadir/quitar.
- [ ] **Renombrar y borrar:** renombrar conserva filtros/canciones; cancelar
  borrado conserva todo y confirmar elimina solo el M3U, no MP3 ni cola.
- [ ] **Pantallas y temas:** escritorio y móvil (390 px), Light Green y otro
  tema, claro/oscuro: controles, desplegables y botones accesibles, modal con
  scroll si hace falta y sin desbordamiento horizontal. Tooltips de iconos.
- [ ] **Errores con datos de prueba:** un año seleccionado o una categoría de
  Remember ausentes avisan sin sustituir el M3U anterior; almacenamiento
  inaccesible o filtros M3U corruptos dan error sin sobrescribir. Recuperar
  datos/rutas y volver a cargar permite reintentar. No provocar fallos con
  archivos reales.

### Comprobaciones del agente y límites

PR [#18](https://github.com/dgomezc/dj-tracks/pull/18), validada globalmente
por el usuario y mergeada en `develop` (datos en Estado actual).

- Compilación de la solución: 0 errores y 0 advertencias; sin tests nuevos.
  Context7 (Minimal API) y MCP Blueprint (Dialog/MultiSelect/Checkbox) consultados.
- API/UI aisladas en 5347/5150, biblioteca propia sintética fuera del repositorio;
  ajustes, música y caché del usuario sin tocar.
- HTTP/disco: opciones reales/canónicas, combinación multi-año/estilo, orden,
  alias Night, vacío = todos, Remember completo opcional, cero coincidencias,
  filtros dentro del único M3U y rutas relativas. Regenerar conserva ID/nombre
  y sustituye entradas/filtros; renombrar conserva metadatos. Manuales editables;
  añadir/quitar una automática y regenerar una manual devuelven 409.
  Reiniciar la API conserva filtros y canciones generadas desde el navegador;
  borrar una automática elimina solo el M3U y mantiene los MP3. Los filtros
  previos por grupos/subestilos de Tracks siguen devolviendo las mismas pistas.
- Validación 400 para nombres vacíos, filtros ausentes/nulos, segmentos nulos
  y traversal; 409 para nombre repetido. Año/categoría ausente: 404 y snapshot
  anterior intacto. Filtros M3U corruptos o con versión desconocida: 500
  explícito sin sobrescribir.
  Playback resuelve tags actuales y streaming Range sigue devolviendo 206.
- Navegador integrado: crear desde lateral, error dentro del modal, selección
  de año/estilo/Remember, creación y actualización de detalle/lateral; editar
  recupera filtros, regenerar actualiza canciones y resumen. Con audio sintético
  en reproducción, cargar añadió tres canciones y reconoció una repetida:
  mismo elemento audio y tiempo avanzando. Regenerar de cuatro a dos canciones
  mantuvo el audio y las cuatro de la cola. Selector del reproductor solo
  ofreció la manual. Cancelar y reabrir dejó el nombre vacío.
- Capturas inspeccionadas de escritorio y viewport de 390 px en iframe real:
  modal y desplegable sin desbordamiento horizontal, botones accesibles con
  scroll, Light Green oscuro y Cyberpunk oscuro/claro.
- Pendientes del usuario: biblioteca y sonido reales, teclado físico/Escape,
  lector de pantalla, todos los temas/dispositivos, reproductor M3U externo
  y comportamiento en su almacenamiento. Las etiquetas internas `Remove`/
  `Clear` de las etiquetas seleccionadas de `BbMultiSelect` siguen en inglés
  en Blueprint 4.1.0; los textos y parámetros de localización expuestos se
  pasan en español. No se modifica la dependencia ni el reproductor F4.2a.
- Una API por carpeta de playlists. Cambios de otras ventanas requieren
  recarga; F4.3 no sincroniza ni regenera automáticamente.
- Servicios, audio/caché sintéticos y scripts temporales retirados al terminar.

## F4.2a: reproductor inferior, opción B (validada globalmente por el usuario)

Aceptación global y autorización de merge el 03/11/2026: «Ok, damos esto por
validado. Mezcla el PR». Se conserva la checklist como registro del alcance;
sus casillas no afirman ejecuciones individuales no detalladas por el usuario.

Barra fija con información/carátula a la izquierda, onda/seek en el centro
y botones a la derecha. Volumen horizontal y mute siempre visibles bajo
los botones, sin controles nativos duplicados. Play/pausa, anterior/siguiente,
shuffle, bucle desactivado/cola/canción, contador/abrir cola y añadir a playlist.
La ficha grande y el tracklist siguen disponibles. Los colores usan las
variables del tema seleccionado; en tablet la onda pasa debajo y en móvil
información, onda y controles se apilan. Se reserva automáticamente la altura
del pie para que el contenido pueda desplazarse por encima de él.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` **en esta rama**,
perfil **DJ Tracks (Api + UI)** y F5. Reiniciar API/UI y recargar completamente.
UI `http://localhost:5050/tracks`, API `http://localhost:5247`.
Configurar las cuatro rutas existentes en `/settings`; usar MP3 reales de
Tracks (`Año\Estilo`), Sessions (`Año\Sesión`, opcional TXT compatible) y
Remember (`Cortas`/`Largas`). Para guardar playlists, su carpeta debe permitir
escritura. FFmpeg en PATH o `Waveform__BinaryFolder` para generar ondas.
No requiere BD, Docker, configuración nueva ni modificar MP3.

- [ ] **Diseño y datos:** reproducir un Track con tags/carátula. En escritorio
  ancho (>1100 px), ver información a la izquierda, onda central y botones
  a la derecha, con volumen debajo como en la propuesta B. Título, artista,
  estilo/año y portada corresponden al archivo; tiempos transcurrido/total/
  restante cambian con el audio. Sin tags/carátula hay mensajes, no datos inventados.
- [ ] **Reproducción y seek:** play/pausa cambia icono y sonido sin perder
  posición. Clic en la onda salta al punto elegido; con foco, flechas buscan
  ±5 s y Home/End al inicio/final. La línea sigue la posición, verde lo
  reproducido y neutro lo pendiente. Probar también una sesión larga.
- [ ] **Volumen/mute:** arrastrar el slider y usar flechas/Home/End cambia
  volumen/porcentaje. Mute silencia sin pausar ni perder la posición; restaurar
  recupera el nivel. Llevar el slider a cero y restaurar recupera el último nivel
  audible. Cambiar canción conserva volumen y mute; ajustar el slider desactiva mute.
- [ ] **Cola y modos:** encolar al menos tres canciones; anterior/siguiente
  cambian pista/datos/onda sin duplicar audio. Shuffle se ilumina al activarlo;
  bucle recorre desactivado → cola → canción → desactivado, con tooltip e icono
  distintos. Al terminar se respeta cada modo. Abrir/cerrar cola desde el pie
  muestra el contador correcto; quitar la activa o vaciar la cola actualiza el pie.
- [ ] **Bibliotecas y playlists:** navegar mientras suena mantiene audio/
  posición; probar Play desde Tracks, Remember y Sessions, también desde cola
  y playlists. «+» guarda la activa de Tracks/Remember en la playlist elegida
  sin interrumpir sonido ni duplicar entradas. En Sessions está deshabilitado;
  la ficha grande conserva su tracklist y la opción de recargarlo.
- [ ] **Responsive, temas y accesibilidad:** comprobar escritorio, tablet
  y móvil (390 px); todos los controles siguen accesibles y el pie no genera
  scroll horizontal. Hacer scroll hasta la última fila: puede quedar por encima
  del pie. Probar claro/oscuro y otro tema. Tabular: tooltips en español,
  foco visible y controles de volumen/onda manejables por teclado.
- [ ] **Errores:** si el navegador bloquea autoplay, aparece un aviso y
  Reproducir permite reintentarlo. Un audio ausente/ilegible da error visible.
  Si FFmpeg/onda falla, se muestra el error y un seek alternativo utilizable
  cuando el audio tiene duración; no se detiene un audio válido.

### Comprobaciones del agente y límites

- `dotnet build DjTracks.slnx`: 0 errores y 0 advertencias.
- API/UI reales en puertos aislados 5347/5150 con MP3 sintéticos propios,
  portada y playlist temporales, sin usar rutas/archivos personales.
- Navegador: play/pausa, tiempo real, seek en onda al 40 % (≈30 s/75 s),
  anterior/siguiente, shuffle/bucle e inicio desde cero en bucle de canción;
  volumen 70 % → cero → restaurar 70 %, mute conservado al cambiar de pista.
- Sin tags ni portada: nombre de fichero, «Sin datos» y «Sin carátula»;
  portada incrustada mostrada en el pie. Remember se guardó en una playlist
  desde el «+» del pie; Sessions conserva tracklist y deshabilita ese botón.
- Navegación conservó el mismo elemento de audio, pausa y posición.
  Capturas inspeccionadas de escritorio (1440 px, pie 112 px) y móvil
  (390 px, pie 248 px), sin desbordamiento horizontal del pie/documento.
  Modo claro comprobado con variables del tema. Autoplay bloqueado mostró aviso.
- Un MP3 sintético inválido mostró errores explícitos de audio, onda y carátula.
  Se hizo visible el seek alternativo, deshabilitado al no haber duración válida.
- Pendientes del usuario: sonido/UX con biblioteca real, sesiones de 1 h+,
  recorrido completo de los modos de cola, arrastre táctil, otros temas y
  fallos reales de almacenamiento/FFmpeg. No se han generado tests.
- Volumen/mute se mantienen durante el circuito, no tras recarga completa.
  BPM y tonalidad de la maqueta eran ilustrativos y no existen en el contrato
  actual; no se añaden datos ficticios ni lectura nueva de tags. La ficha grande
  se conserva para no perder álbum, archivo, avisos ni tracklist.

### Tercera revisión de onda: aceptada en la validación global de F4.2a

Confirmación del usuario el 03/11/2026: «ahora está perfecto». Se acepta el
tamaño/aspecto final de la onda; no se presupone que se haya recorrido el resto
de la checklist ni que esté autorizado el merge del PR #17.

Arranque: Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en la rama del
PR #17, perfil **DJ Tracks (Api + UI)** y F5. UI
`http://localhost:5050/tracks`, API `http://localhost:5247`, rutas de biblioteca
configuradas y FFmpeg disponible para ondas nuevas. Reiniciar UI y recargar
completamente para cargar el módulo JS nuevo; la API conserva el algoritmo
RMS. **No borrar ni regenerar caché v2**: el ajuste se aplica también a las
ondas ya guardadas. Si todavía hay v1 se regenera automáticamente como antes.

El RMS lineal se veía demasiado pequeño. Se realza solo el dibujo con la curva
fija `level * (1 + 0.75 * (1 - level))`, después de agrupar la energía RMS.
El incremento es mayor en niveles bajos/medios y disminuye hacia los altos:
no hay normalización por canción ni un multiplicador que recorte los niveles
altos al techo. Conserva cero, uno y el orden de amplitudes. No es una escala
de medida lineal; es una decisión de legibilidad visual. Sin cambios en MP3,
datos RMS, generación progresiva, caché, dimensiones del reproductor o controles.

- [x] **Tamaño/aspecto aceptados por el usuario** («ahora está perfecto»).
  No consta desglose individual de pasajes o dispositivos.
- [ ] **Cobertura adicional de contraste:** reproducir las mismas pistas que se veían
  pequeñas y comparar partes suaves, bombos y bajos sostenidos. Las barras
  bajas/medias deben verse más altas; las fuertes deben conservar diferencias,
  sin convertirse todas en una banda al máximo. Silencio como línea mínima.
- [ ] **Repetir — caché/responsive:** abrir una onda RMS ya cacheada en Tracks,
  Sessions y Remember, en escritorio y móvil. El realce debe verse sin regenerar,
  sin desbordamientos ni nueva saturación al reducir el ancho.
- [ ] **Repetir — carga/seek:** con una onda aún no generada, comprobar aparición
  progresiva y altura estable de barras terminadas. Clic y flechas deben seguir
  buscando; cambiar de pista durante la carga no recupera bloques de la anterior.
  No hace falta repetir volumen/mute ni la checklist general por este ajuste.

Comprobaciones del agente:

- `dotnet build DjTracks.slnx`: 0 errores y 0 advertencias.
- Navegador real con el módulo JS del repositorio y datos sintéticos, sin iniciar
  API/UI ni usar música personal: comparación visual antes/después y ancho móvil.
  En canvas de 100 px, RMS 0,05 / 0,1 / 0,2 / 0,5 / 0,8 pasa de
  **4,4 / 8,8 / 17,6 / 44 / 70,4 px** a
  **7,535 / 14,74 / 28,16 / 60,5 / 80,96 px**.
  RMS 1 conserva 88 px; silencio conserva 1 px.
- 1001 niveles entre cero y uno medidos en el dibujo real: todos finitos,
  no decrecientes, sin meseta de recorte superior (solo mínimo de silencio).
  Primera barra terminada estable al recibir el siguiente bloque.
- La comparación fue aislada, no una prueba nueva del reproductor integrado
  ni de música real. La aceptación del tamaño sigue pendiente del usuario.
  Servicio y script temporal de comparación retirados; sin tests nuevos.

### Segunda revisión de onda: RMS y caché (histórico; dibujo ajustado en revisión 3)

Mismo arranque de F4.2a: Visual Studio 2026, perfil **DJ Tracks (Api + UI)**,
UI `http://localhost:5050/tracks`, API `http://localhost:5247`, FFmpeg disponible.
Reiniciar **ambos** proyectos y recargar completamente para cargar también el JS.
Las entradas antiguas (v1) se regeneran automáticamente al abrirlas; no hace
falta cambiar de nombre los MP3 ni borrar datos manualmente. Se han eliminado
los **cinco JSON de ondas** de `src/DjTracks.Api/App_Data/Waveforms` de este
workspace y la carpeta ha quedado vacía. No se ha accedido al checkout principal
ni a sus cachés; allí la versión nueva invalida las anteriores al reproducir.
No se han borrado MP3, playlists ni ajustes.

El máximo absoluto de cada tramo se sustituye por RMS de ambos canales:
los golpes breves no elevan todo el tramo al pico más alto. El dibujo agrega
energía, no máximos, y mantiene escala lineal fija, sin autoganancia, filtros
de graves ni modificación del audio. La raíz forma parte del cálculo RMS,
no de una amplificación visual como la retirada en la primera revisión.

- [ ] **Repetir — generación sin caché:** reproducir un Track largo; antes
  de finalizar FFmpeg deben aparecer barras desde la izquierda y avanzar el
  indicador, dejando vacía la zona aún no generada. El audio sigue sonando;
  no debe esperarse al 100 % para ver la primera parte.
- [ ] **Nuevo — electrónica/RMS:** comparar una parte con bombos/bajos breves,
  otra sostenida y un pasaje suave de la misma pista. Deben reflejar su energía
  media, no rellenar cada tramo por su pico más alto. No se eleva cada canción
  al máximo; el silencio queda como una línea mínima y las barras terminadas
  mantienen su altura al llegar nuevos bloques. Probar escritorio y móvil:
  reducir ancho no debe volver a inflar la onda al agrupar barras.
- [ ] **Repetir — bibliotecas/caché:** probar también Sessions (incluida una
  sesión de 1 h+) y Remember, incluidas pistas que tenían onda anterior:
  primera reproducción regenera; volver a una ya generada mantiene la misma
  amplitud y carga completa inmediata desde caché.
- [ ] **Repetir — seek y continuidad:** clic/flechas en la onda, pausa/continuar
  y cambio de pista durante la generación; audio/posición/onda corresponden a
  la activa, sin reaparecer los bloques de la anterior. Volumen/mute y resto
  de controles no cambian en esta revisión; no hace falta repetir su checklist completa.

Comprobaciones del agente de la segunda revisión:

- Compilación completa: 0 errores y 0 advertencias.
- Medición temporal con el generador real y MP3 sintético propio de 80 s
  (seno estéreo, un solo canal, oposición de fase, bombo/bajo y silencio).
  Primer bloque a **0,558 s**, final a **1,020 s**, 64 bloques de datos;
  arrays emitido/final idénticos. Diferencia máxima frente al RMS calculado
  independientemente sobre el PCM decodificado: **2,978 × 10⁻⁸**.
- Seno de amplitud 0,8: RMS medio **0,565654**; un solo canal **0,399967**;
  oposición de fase **0,565614** (sin cancelación). Bombo/bajo transitorio:
  promedio de máximos anterior **0,159820**, RMS medio **0,052207**.
  Silencio **0**. No son mediciones de archivos personales.
- Llamada sin callback: misma onda, sin bloqueo. Cancelación tras el primer
  bloque propagada. Caché v1 con valores antiguos forzados: regeneración en
  65 bloques (incluido final), versión 2 y valores idénticos; lectura siguiente:
  un bloque completo con 1024 valores idénticos.
- Módulo JS real ejecutado con canvas instrumentado, no navegador visual:
  escala 0,1 / 0,5 / 1 → **8,8 / 44 / 88 px** en 100 px.
  Agrupación fraccionaria `[0; 0,5; 1]` en dos barras → **25,403 / 76,210 px**,
  coincide con RMS ponderado, no con máximos. La primera no cambia al completar
  la segunda. Con 1024 valores/692 barras: 10 barras al recibir el primer bloque
  de 16, 692 al completar; altura inicial conservada.
- Sin tests añadidos al repositorio. Scripts, audio y caché de medición temporales
  retirados. Esta revisión no incluye nueva validación visual en navegador ni
  escucha de música real: corresponde al usuario. RMS representa energía;
  una señal sostenida realmente fuerte seguirá mostrando barras altas.
- Referencia consultada mediante Context7: [manual oficial de FFmpeg](https://ffmpeg.org/ffmpeg-all.html),
  `astats` distingue niveles pico/RMS; `showwavespic` ofrece agregación average/peak
  y escala lineal. Se elige RMS estéreo por conservar energía y evitar que un
  transitorio domine el intervalo, no una atenuación arbitraria del dibujo.

### Primera revisión de onda (histórico, sustituida por RMS)

El primer ajuste retiró `sqrt(peak / maxPeak)`, reforzó el streaming y corrigió
el progreso entero. Seguía guardando máximos absolutos, por eso no resolvía
el nuevo fallo reportado con electrónica. Estas mediciones anteriores no
sustituyen la validación de la revisión RMS:

- Navegador real + API/UI aisladas, MP3 propio de una hora sin caché:
  onda parcial visible a los **1,507 s** (3 %, 22/692 px) y crecimiento a
  **6,008 s** (18 %, 131/692 px), aún generándose; no es solo comprobar HTTP 200.
- El flujo local previo ya entregaba bloques: no se reprodujo el bloqueo total
  reportado. Se desactiva explícitamente buffering del host en Tracks/Sessions/
  Remember además del flush existente. Falta confirmar el resultado en el
  arranque real del usuario; no se atribuye el fallo a una infraestructura no comprobada.
- Medición del dibujo real con picos 0,1 / 0,5 / 1 en canvas de 100 px:
  alturas **8,8 / 44 / 88 px**. La primera mantiene 8,8 px después de
  recibir el pico mayor; antes se normalizaba al máximo y se amplificaba con raíz.
- Progreso entero en DOM (1 %, 3 %, …), sin comas decimales en estilos/atributos.
  Datos temporales propios; sin tests nuevos ni cambios en el audio.
- Medición adicional de NDJSON sin caché: primer bloque con 16 picos a
  **0,696 s**, `IsComplete=false`; final a **30,316 s**, 65 bloques.
  Siguiente lectura cacheada: un bloque con 1024 picos y `IsComplete=true`.
  En navegador la carga llegó al final y la flecha derecha siguió buscando +5 s.

## F4.1: playlists manuales (validada por el usuario)

Gestión en `/playlists` y panel izquierdo (cuando el ancho lo permite).
Crear y renombrar en ventana modal con Cancelar/Aceptar; borrar con confirmación;
añadir canciones desde Tracks y Remember
con el botón «Añadir a playlist»; quitar entradas desde la gestión. Todos los
botones de solo icono muestran tooltip con su acción.
Sessions excluidas. Nombre de 1–120 caracteres sin controles, espacios exteriores
recortados, único sin distinguir mayúsculas. Orden de incorporación y referencias
sin repetidos; homónimos de distinta biblioteca/carpeta son diferentes.

Un JSON `<id N minúsculo>.json` por playlist en la ruta configurada, con
identificadores relativos de biblioteca/carpeta/MP3, sin rutas absolutas, URLs
ni tags guardados. Cambiar nombre conserva ID/entradas; borrar solo elimina ese
JSON, nunca audio. Guardado atómico por temporal; errores visibles y JSON corrupto
protegido. Solo una API por carpeta: sin coordinación con editores externos.

Cargar resuelve tags actuales y añade al final de la cola sin iniciar/interrumpir
audio ni duplicar entradas. Si falta un MP3, no cambia nada de la cola y avisa;
su referencia se puede quitar de la playlist. Editar/borrar una playlist no cambia
la cola ya cargada. Recarga del navegador vacía la cola, no las playlists.
Sin export M3U, automáticas, watcher, reordenación, BD ni tests nuevos.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), `DjTracks.slnx`, perfil **DJ Tracks (Api + UI)** y F5.
UI `http://localhost:5050/playlists`, API `http://localhost:5247`.
Reiniciar API/UI y recargar completamente tras cambiar de rama. Las cinco rutas
de Configuración deben existir; Playlists requiere lectura/escritura para la API.
Usar MP3 de Tracks (`Año\Estilo`) y Remember (`Cortas`/`Largas`); FFmpeg en PATH
o `Waveform__BinaryFolder` para la onda. No requiere BD ni modificar los MP3.

- [ ] **Nuevo (2ª revisión):** en escritorio (≥960 px) el «+» junto a «Playlists
  manuales» del panel izquierdo abre el modal de nueva playlist; el lápiz junto a
  cada nombre abre el de renombrar con ese nombre. Renombrar la playlist abierta
  actualiza el título y los botones de `/playlists`; renombrar otra solo cambia su
  nombre. En `/playlists` de escritorio ya no aparecen «Nueva playlist» ni
  «Renombrar playlist»; en móvil (<960 px, sin lateral) sí, con el mismo modal.
- [ ] **Nuevo (2ª revisión):** en la tabla de una playlist, «Reproducir» suena la
  canción con onda, carátula y datos en «Ahora suena»; «Añadir a la cola» la agrega
  sin interrumpir el audio y, si ya estaba, avisa sin duplicarla. Funciona con
  canciones de Tracks y de Remember. Si falta el MP3 de esa canción, avisa sin
  tocar la cola; las demás canciones se pueden seguir reproduciendo.
- [ ] **Nuevo (revisión):** «Nueva playlist» abre un modal con el foco en Nombre.
  Cancelar, Escape o abrir y cerrar sin escribir no crean nada; Aceptar vacío o con
  nombre repetido muestra el error dentro del modal sin cerrarlo; Aceptar válido
  cierra, abre la playlist y actualiza el lateral. Enter en el campo equivale a Aceptar.
- [ ] **Nuevo (revisión):** «Renombrar playlist» abre el modal con el nombre actual.
  Cambiar el texto y Cancelar/Escape conserva el nombre; al reabrir vuelve a mostrar
  el actual. Aceptar renombra, muestra «Playlist renombrada.» y actualiza lateral.
- [ ] **Nuevo (revisión):** pasar el ratón y tabular por los botones de icono muestra
  su tooltip en español: cabecera (modo claro/oscuro, Configuración), reproductor
  (anterior, siguiente, aleatorio), filas de Tracks/Sessions/Remember (Reproducir,
  Añadir a la cola, Añadir a playlist), Cola (Reproducir/Sonando ahora, Quitar de la
  cola, Cerrar cola) y tabla de la playlist (Quitar de la playlist). Los botones
  siguen haciendo lo mismo y el tooltip desaparece al salir.
- [ ] Crear dos playlists con nombres distintos: aparecen ordenadas en gestión y
  lateral; nombres vacíos, largos o repetidos avisan sin alterar las existentes.
- [ ] Desde Tracks (también resultados filtrados) y Remember Cortas/Largas,
  «Añadir a playlist» permite elegir y guardar. Repetir no duplica; homónimos de
  carpetas/bibliotecas diferentes coexisten. Sessions no ofrece el botón.
- [ ] Abrir la playlist: referencias en orden de incorporación. Renombrar conserva
  canciones y actualiza lateral; quitar una solo cambia la playlist, no audio/cola.
- [ ] Con audio sonando y una cola existente, «Añadir playlist a la cola» agrega
  solo las canciones que falten, sin reiniciar audio/posición. Repetir agrega cero;
  cargar sobre cola vacía no inicia audio. Siguiente o Play en Cola sí reproduce.
- [ ] Reproducir la mezcla cargada y avanzar (también fin automático con Cola
  abierta): indicador/ficha/onda/portada y procedencia correctos, sin tracklist
  residual de Sessions. Navegar conserva la cola y el audio.
- [ ] Recargar completamente y reiniciar API/UI: las playlists y nombres/entradas
  persisten; la cola se vacía. Borrar pide confirmación; cancelar conserva todo;
  confirmar elimina solo esa playlist y no los MP3 ni la cola ya cargada.
- [ ] Modo claro/oscuro con Light Green y otro tema, ventana ancha/estrecha y
  nombres largos: lateral o enlace Playlists accesibles, selector/tabla/formularios
  legibles; scroll sin controles tapados.
- [ ] Solo con datos de prueba y copia de seguridad: MP3 ausente muestra error al
  cargar sin modificar cola y permite quitar su referencia; ruta inaccesible o
  JSON inválido avisan sin aparentar éxito ni sobrescribir datos. Restaurar y
  recargar recupera. No borrar/modificar datos reales para provocar estos casos.

### Comprobaciones del agente

- `dotnet build DjTracks.slnx`: correcto, 0 errores/advertencias, sin tests nuevos.
  Consultados context7 (binding Minimal API) y MCP Blueprint (Sheet/Select).
- API aislada: listado vacío, crear/recortar nombre Unicode, renombrar conservando
  ID/entradas, quitar y borrar, referencias homónimas Tracks/Cortas/Largas y orden,
  deduplicación, tags actuales y Year/Style nulos en Remember. Datos JSON sin
  rutas absolutas ni URLs; persistencia y resolución tras reiniciar API/UI.
- Validación 400 para nombres vacíos/>120/con controles, Sessions, categoría
  incorrecta, traversal/rutas, archivo no MP3 y combinación de campos incoherente.
  Duplicar nombre sin distinguir mayúsculas: 409; MP3/playlist ausentes: 404.
- Concurrencia en una API: doce altas simultáneas del mismo archivo dejan una
  entrada; tres archivos distintos simultáneos se conservan todos; ocho creaciones
  con el mismo nombre dan un éxito y siete conflictos.
- Destino bloqueado durante renombrado: 503, JSON anterior idéntico y sin
  temporales residuales. JSON gestionado corrupto: leer/listar/crear/renombrar/borrar
  dan 500 sin sobrescribir/eliminar el archivo. JSON ajeno al patrón se conserva.
  Ajustes corruptos 500, ajustes ausentes 409, raíz Playlists ausente 503.
- Navegador: crear, añadir desde Remember Cortas/Largas y Tracks, repetir sin
  duplicar, renombrar, quitar conservando cola, cancelar/confirmar borrado sin
  tocar audio/cola. Cargar mezcla sobre audio activo: añade dos/falta una ya
  en cola; repetir añade cero, mismo elemento audio y tiempo avanzando.
- Tras recarga/reinicio: nombre/entradas persistentes y cola vacía. Cargar sobre
  cola vacía no inicia audio; Play en Cola sí. MP3 ausente muestra error sin
  alterar cola y permite editar; restaurar y volver a cargar recupera.
- Sessions no ofrece botón de playlist. Con una sesión reproduciéndose, cargar
  playlist conserva audio y tracklist; fin real con Cola abierta pasa a Remember,
  actualiza procedencia/ficha y retira tracklist. Onda y ficha de Tracks/Remember
  siguen funcionando; navegación conserva audio. Sin error Blazor no controlado.
- Lateral comprobado en iframe real a 1280 px: crear/renombrar/borrar actualizan
  enlaces y contadores del mismo circuito. A 642 px gestión accesible desde
  cabecera. Capturas inspeccionadas Light Green/Cyberpunk claro/oscuro.
  Nombre de 120 caracteres comprobado en gestión y selector a 320 px: sin
  solapamientos ni desbordamiento de página. Tabla de música con scroll horizontal
  interno para acceder a las acciones; estilos definitivos comprobados tras
  compilar/reiniciar, sin depender de CSS inyectado en las pruebas.
- No comprobados biblioteca real, sonido por hardware, todos los temas/tamaños
  ni varias APIs sobre el mismo directorio (no soportado). No hay watcher entre
  ventanas: usar Recargar. Los servicios/fixtures aislados se retiraron al acabar;
  ajustes privados y datos reales sin tocar.
- Revisión tooltips/modal (28/10/2026): consultado MCP Blueprint (Tooltip/Dialog);
  build 0 errores/advertencias. Fixture aislado en navegador: crear vacío muestra
  error en el modal sin cerrarlo; crear válido navega y actualiza lateral; renombrar
  abre con el nombre actual y foco en el campo; Cancelar y Escape no guardan y al
  reabrir se restaura; duplicado (mayúsculas) muestra el 409 en el modal; válido
  renombra y actualiza lateral. Tooltips abiertos por hover y por foco (eventos
  sintéticos: el canvas no tiene foco del sistema) en cabecera, reproductor, filas
  de Tracks/Sessions/Remember y Cola; se ven sobre el panel de Cola; quitar con
  tooltip abierto no deja tooltips huérfanos. Play, añadir a cola/playlist, Cerrar
  cola y modo claro/oscuro siguen funcionando. Capturas Light Green oscuro/claro y
  Cyberpunk claro/oscuro; modal a 320 px sin desbordamiento (botones apilados).
  No comprobados con teclado físico ni lector de pantalla.
- Segunda revisión (28/10/2026): build 0 errores/advertencias. API en fixture:
  `playback?entryId=` devuelve solo esa entrada, 404 con entrada inexistente y sin
  parámetro sigue devolviendo todas. Navegador a ~800 px: lateral oculto y botones
  de crear/renombrar visibles en la página; «Añadir a la cola» agrega y la segunda
  vez avisa «ya estaba en la cola»; «Reproducir» muestra la canción en «Ahora suena»
  y la añade a la cola. A 1300 px (iframe escalado): «+» y lápices en el lateral,
  botones de la página ocultos; renombrar la playlist abierta desde el lápiz
  (duplicado con error en el modal, válido actualiza título, selector y lateral);
  Escape en otra no guarda y al reabrir muestra el nombre actual; renombrarla solo
  cambia su nombre; «+» crea y navega a la nueva. Tooltip del lápiz visible.
  Capturas en Light Green oscuro y Cyberpunk oscuro y claro (modal incluido).

Confirmación del usuario el 02/11/2026: «Perfecto, sigue con el siguiente punto».
PR #15 mergeada en `develop`; merge commit `b599082`.

## F4.2: playlists guardadas en M3U (validada por el usuario)

Revisión del usuario del 03/11/2026: «Hay que quitar el botón de exportar m3u y que
el guardado de los playlist sea automático… No tiene sentido mantener tanto m3u
como json, con uno de los dos vale». Elegido con el usuario: **solo M3U**, en la
carpeta **Playlists**, eliminando la opción «Raíz M3U».

- Cada playlist es `<nombre>.m3u` (UTF-8, nombre saneado) en la carpeta Playlists.
  Se reescribe automáticamente al crear, renombrar, añadir o quitar canciones, y
  se borra al borrar la playlist. Ya no hay botón «Exportar M3U» ni endpoint.
- Contenido: `#EXTM3U`, `#PLAYLIST:<nombre>`, `#DJTRACKS-ID:<id>` y, por canción,
  `#EXTINF:<segundos>,<Artista - Título>` + ruta relativa a la carpeta Playlists
  (p. ej. `../Tracks/2024/Techno/a.mp3`); absoluta solo si está en otra unidad.
- Las playlists JSON de F4.1 se convierten a M3U al primer acceso y se borra el
  JSON. Un JSON antiguo inválido no se toca y se avisa.
- Un M3U añadido a mano en la carpeta aparece como playlist si todas sus rutas
  son MP3 de Tracks (`Año\Estilo\archivo`) o Remember (`Cortas|Largas\archivo`);
  si no, se muestra un error con el archivo y la línea, sin sobrescribirlo.
- Configuración tiene cuatro rutas; `m3uRoot` del JSON de ajustes se ignora y
  desaparece al volver a guardar.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), `DjTracks.slnx`, perfil **DJ Tracks (Api + UI)** y F5.
Reiniciar API/UI tras cambiar de rama. UI `http://localhost:5050/playlists`.
La carpeta Playlists debe existir y permitir lectura/escritura. Recomendado:
copia de seguridad de la carpeta Playlists antes de arrancar (se migrarán tus
2 playlists JSON). No requiere BD.

- [ ] **Nuevo:** al abrir `/playlists`, tus playlists JSON anteriores aparecen con
  el mismo nombre y canciones; en la carpeta Playlists hay un `.m3u` por cada una
  y ya no están los `.json`.
- [ ] **Nuevo:** en `/playlists/{id}` ya no aparece «Exportar M3U».
- [ ] **Nuevo:** crear una playlist crea `<nombre>.m3u`; añadir canciones de Tracks
  y Remember y quitar una actualiza el fichero al momento (abrirlo en un editor:
  `#EXTM3U`, nombre, una línea `#EXTINF` y una ruta relativa por canción).
- [ ] **Nuevo:** renombrar cambia el nombre del fichero (también si solo cambian
  mayúsculas) y conserva canciones; borrar elimina el `.m3u`, no los MP3.
- [ ] **Nuevo:** abrir el `.m3u` en un reproductor externo (VLC, foobar…): suenan
  las canciones (rutas relativas a la carpeta Playlists).
- [ ] **Nuevo:** `/settings` muestra cuatro rutas (sin «Raíz M3U»); guardar funciona.
- [ ] **Repetir:** cargar la playlist en la cola, Reproducir/Añadir a la cola por
  canción y quitar siguen funcionando como en F4.1; persisten tras reiniciar.
- [ ] **Repetir:** Light Green y otro tema, en claro y oscuro: página de playlists
  y Configuración legibles.

### Comprobaciones del agente

- `dotnet build` de la solución (a carpeta temporal porque Visual Studio tenía la
  app en ejecución): 0 errores/advertencias. Sin tests nuevos.
- API en fixture aislado: migración de un JSON antiguo a `Vieja_Lista.m3u`
  (nombre con `/` saneado; ID conservado) y borrado del JSON; JSON antiguo
  inválido devuelve 500 sin tocar el fichero. Crear, añadir Tracks (incluido un
  archivo que empieza por `#`) y Remember, quitar, renombrar solo mayúsculas,
  renombrar a otro nombre, nombre de archivo equivalente → 409, `playback` y
  borrar: el fichero en disco refleja cada cambio. `POST …/export` → 404.
- M3U externo sin ID con ruta absoluta, separador `\`, categoría en minúsculas y
  entrada repetida: se lista con 2 canciones. M3U con una ruta fuera de las
  bibliotecas: error 500 explícito y fichero intacto.
- `PUT /api/settings` con cuatro rutas guarda sin `m3uRoot`.
- Navegador integrado: Configuración con cuatro rutas; playlist migrada abierta
  sin botón de exportar (Light Green oscuro). No comprobados otros temas, modo
  claro, reproductores externos ni la biblioteca real.

Validada globalmente por el usuario el 03/11/2026: «Perfecto, haz el PR y para,
que quiero añadir un paso extra». Esta aceptación no amplía las comprobaciones
individuales del agente. PR #16 listo para merge, pendiente de autorización
expresa. Trabajo en pausa: el usuario añadirá un paso antes de F4.3.
## F3.1: Remember (validada por el usuario)

`/remember` abre Cortas y permite cambiar a Largas. MP3 por nombre ascendente,
tags básicos, duración, avisos de tags ilegibles por archivo, vacío y errores
explícitos. Play inicia la entrada; añadir no interrumpe ni duplica. Cola
compartida con Tracks/Sessions; streaming Range, onda progresiva/cacheada y
portada incrustada del MP3. Ficha/cola identifican Remember y categoría sin
atribuir año/estilo de carpetas ni mantener tracklist anterior.

La raíz configurada contiene `Cortas\Audio.mp3` y `Largas\Audio.mp3` (nombres
exactos); MP3 directamente dentro de cada categoría, sin niveles adicionales.
Extensión `.MP3` admitida; otros archivos, subcarpetas y enlaces excluidos.
Una categoría inexistente muestra error y permite seleccionar la otra.
No se añaden playlists, filtros de Tracks ni base de datos.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en `fase/f3-1-remember`,
perfil **DJ Tracks (Api + UI)** y F5. UI `http://localhost:5050/remember`, API
`http://localhost:5247`. Mantener rutas Tracks/Sessions/Remember configuradas y
accesibles a la API; Remember apunta a la raíz que contiene Cortas y Largas.
Usar MP3 válidos; FFmpeg disponible para la API (PATH o `Waveform__BinaryFolder`)
para la onda, sin BD. Reiniciar Api/UI y recargar completamente la página
para renovar la cola en memoria.

- [ ] Abrir Remember: Cortas inicial; cambiar a Largas y volver; lista correcta,
  nombre ascendente, tags/duración o «Sin datos». Volver a cargar mantiene
  categoría. Archivos corruptos avisan por fila sin impedir ver los demás;
  vacíos muestran mensaje. Subcarpetas y TXT no se listan.
- [ ] Play inicia el MP3; audio/pausa/volumen/seek y onda interactiva operativos.
  Primera onda progresiva, después cacheada. Portada incrustada propia; sin
  imagen muestra «Sin carátula». Ficha muestra Remember · Cortas/Largas,
  sin año/estilo ni tracklist de Sessions.
- [ ] Añadir sin iniciar/interrumpir audio; repetir y Play después de añadir
  no duplican. Mismo nombre en Cortas/Largas/Tracks/Sessions puede coexistir.
- [ ] Cola mixta: anterior/siguiente y fin automático con panel abierto actualizan
  indicador, ficha, onda y portada/tracklist correspondientes. Shuffle/bucle,
  quitar actual y vaciar conservan comportamiento previo.
- [ ] Navegar Remember/Tracks/Sessions/Inicio conserva cola/audio. Explorar otra
  categoría no cambia lo que suena. Recarga completa vacía la cola.
- [ ] Claro/oscuro con Light Green y otro tema, ventana estrecha/lista larga:
  selector, tabla, controles, ficha y cola legibles sin tapar controles.
- [ ] Con datos de prueba, categoría o almacenamiento ausente: error visible,
  recargar y elegir otra categoría permiten recuperar; Configuración accesible.
  No modificar/borrar datos reales para provocar errores.

### Comprobaciones del agente

- `dotnet build DjTracks.slnx`: correcto, 0 errores y advertencias; sin tests nuevos.
- API con MP3 sintéticos válidos: Cortas/Largas, orden ascendente, tags y aviso
  por corrupto, extensión `.MP3`, Year/Style nulos, TXT/subcarpetas excluidos.
  Range bytes=4-9: 206 y seis bytes. Portada PNG idéntica a la incrustada y null
  sin imagen. Primera onda 65 bloques NDJSON/1024 picos; caché un bloque completo.
- Categoría inválida, ruta/traversal y archivo no MP3:
  400; fichero ausente 404; portada corrupta 503. Categoría ausente y categoría
  junction devuelven 404 en los cuatro endpoints. Vacío 200, sin ajustes 409,
  JSON inválido 500, almacenamiento ausente 503. Datos/ajustes de prueba aislados.
- Regresión API de Tracks/Sessions: carátulas correctas y tracklist de Sessions
  conservado tras extraer helpers internos para reutilizar lectura/resolución.
- Navegador: Cortas inicial, cambiar categoría y recargar mantienen selección;
  vacío y error por carpeta desaparecida visibles, recuperación seleccionando
  Cortas. Añadir no inicia audio; repetir y Play tras añadir no duplican.
  Homónimos Cortas/Largas y otras bibliotecas coexisten. Explorar/añadir conserva
  elemento audio activo. MP3 con áñ, `&`, `+` reproduce correctamente.
- Play: audio real avanza, onda dibujada, portada cargada y ficha sin año/estilo.
  Largas sin imagen retira portada anterior. Clic en onda a 50 % busca a unos
  22,6 s de 45 s. Fin real del audio avanza con Cola abierta y procedencia
  Remember · Cortas/Largas correcta. Shuffle, bucle cola, quitar actual y vaciar
  probados; vaciar retira audio y panel de tracklist.
- Cola mixta: Sessions recupera su tracklist/portada/onda; Remember los sustituye
  sin mantener tracklist; Tracks conserva ficha de año/estilo y portada/onda.
  Navegar de vuelta a Remember conserva el mismo audio.
- Capturas inspeccionadas a 642 px en Light Green y Cyberpunk, claro/oscuro,
  con tags, corrupto y portada/ausencia: datos y controles legibles, sin
  desbordamiento de página. Temas aplicados temporalmente en DOM, modo con botón.
  Consultados MCP Blueprint DataTable y documentación .NET.
- No se ha comprobado sonido por hardware, biblioteca real ni todos los
  tamaños/temas. Servicios y biblioteca temporal retirados después de comprobar;
  ajustes privados y datos reales sin tocar.

Validación global del usuario recibida el 28/10/2026 con «ok, continua».

## F2.2: tracklist de la sesión activa (validada por el usuario)

La ficha «Ahora suena» carga el TXT compatible de la carpeta de la sesión que se
está reproduciendo, desde Play o Cola. Admite las cuatro variantes de nombre
documentadas en PLAN, carpetas con/sin fecha y mayúsculas/minúsculas.
Decisión confirmada en esta fase: si hay varios, leer el primero que se encuentre;
se usa el orden por nombre del listado, sin concatenar ni selector. El fichero
elegido se identifica en la ficha. La selección es por carpeta, compartida si hay
varios MP3 dentro de ella.

Se conservan líneas, números, títulos y texto original, incluidas líneas sin el
formato `N. Artista - Track`, sin interpretar HTML. Se lee UTF-8 con/sin BOM o
Unicode con BOM; codificaciones no válidas muestran aviso para guardar como UTF-8.
No se añaden marcas, edición, seek por canción, escrituras de TXT/JSON ni BD.
No hay caché: «Volver a cargar tracklist» obtiene cambios sin interrumpir audio.
Las checklists de F2.1 de abajo son históricas, previas a esta lectura.

### Arranque y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en `fase/f2-2-tracklist`,
perfil **DJ Tracks (Api + UI)** y F5. UI `http://localhost:5050/sessions`, API
`http://localhost:5247`. Mantener ruta Sessions configurada y accesible, MP3
válidos bajo `Año\Nombre de sesión\Audio.mp3`, TXT compatibles junto al audio.
FFmpeg disponible para la API mediante PATH o `Waveform__BinaryFolder`; sin BD.
Reiniciar Api/UI y recargar completamente la página para renovar la cola en memoria.

- [ ] Reproducir una sesión con cada variante de TXT: `Audio.txt`, `Tracklist.txt`,
  `Tracklist - Audio.txt`, `Audio - Tracklist.txt` (también `.TXT` y nombres de
  carpeta). En «Ahora suena» aparecen nombre del TXT y texto con acentos,
  numeración y saltos de línea correctos; la onda/carátula siguen operativas.
- [ ] Si hay varios TXT compatibles, solo aparece el primero por nombre; no
  concatena contenido ni pide elegir. `Notas.txt` y TXT en subcarpetas no se leen.
- [ ] Sesión sin TXT muestra aviso de ausencia; TXT vacío muestra «El tracklist
  está vacío». Un TXT con codificación inválida muestra error y permite recargar;
  audio y onda siguen funcionando.
- [ ] Editar un TXT de prueba mientras se reproduce y «Volver a cargar tracklist»:
  muestra la modificación sin reiniciar el audio ni cambiar la cola/posición.
- [ ] Navegar Sessions/Tracks/Inicio conserva el tracklist de la sesión activa,
  no el de la carpeta explorada. Cambiar desde Cola, anterior/siguiente y fin
  automático actualiza el texto; cambios rápidos no dejan texto anterior.
  Reproducir un Track o vaciar cola retira el panel.
- [ ] Repetir claro/oscuro con Light Green y otro tema, ventana estrecha y texto
  largo: ficha legible, líneas ajustadas y scroll del tracklist sin tapar controles.

### Comprobaciones del agente

- `dotnet build DjTracks.slnx`: 0 errores y advertencias. No se generaron tests.
- API con biblioteca temporal aislada y MP3 sintéticos válidos: cuatro variantes
  TXT, `.TXT`, UTF-8 con/sin BOM, acentos y saltos de línea exactos, UTF-16 con BOM,
  ausencia (null/null), vacío y primer candidato entre varios sin concatenar.
  Edición y recarga sin caché; TXT bloqueado devuelve 503 sin probar otro candidato.
  Codificación inválida y rutas inválidas/MP3 ausente en request devuelven 400;
  audio/carpeta ausentes 404; ajustes no creados 409 y JSON de ajustes inválido 500.
- Navegador: Play inicia audio y muestra contenido/nombre del TXT con onda.
  HTML incluido en el TXT se muestra como texto, sin crear elementos script.
  Ausencia, vacío y error de codificación visibles sin parar audio ni quitar onda.
  Tras corregir el TXT, recargar mantiene el mismo elemento audio y el tiempo
  avanza de 5 a 5,7 s; navegar a Inicio conserva audio y tracklist.
- Anterior/siguiente, cinco cambios rápidos de ida/vuelta y fin real del audio
  con Cola abierta actualizan texto para la entrada activa. Reproducir un Track
  oculta el panel; volver a sesión lo recupera. Vaciar cola retira audio y panel.
- Capturas inspeccionadas a 642 px en Light Green y Cyberpunk, claro/oscuro,
  con 80 líneas largas: texto legible, ajuste de línea, scroll interno y sin
  desbordamiento horizontal de página. Temas aplicados temporalmente en DOM;
  modo alternado con el control de cabecera. MCP Blueprint Card y documentación
  .NET de lectura/codificación consultados.
- No se ha comprobado biblioteca real ni sonido por hardware ni todos los
  temas/tamaños/codificaciones. No hay soporte específico de ANSI/Windows-1252:
  ante bytes no válidos se pide guardar como UTF-8. API/UI y datos temporales
  retirados; ajustes privados sin tocar.

Aceptación global del usuario registrada el 28/10/2026, incluida la revisión
responsive. Las checklists se conservan como detalle histórico de la entrega,
sin atribuir comprobaciones individuales adicionales.

### Revisión responsive del tracklist (28/10/2026)

Por petición del usuario, el tracklist aparece a la derecha de carátula/datos
cuando hay ancho suficiente dentro de «Ahora suena», y debajo en espacios
estrechos. Mantiene scroll interno y ajuste de líneas; Tracks sin tracklist
conserva todo el ancho para sus datos.

- [ ] Repetir con una sesión y TXT largo en ventana grande: tracklist a la derecha,
  datos a la izquierda, sin desbordamientos. Estrechar ventana: tracklist debajo,
  legible y con scroll interno. Probar claro/oscuro y otro tema además de Light Green.
- [ ] Reproducir un Track: sin columna vacía; volver a sesión restaura el tracklist.

Comprobado por el agente: compilación aislada con `--artifacts-path` sin errores
ni advertencias (la compilación normal estaba bloqueada por la depuración activa,
que no se detuvo). Edge headless con el CSS real y marcado sintético de la ficha:
columnas a 1200/820 px disponibles, apilado a 780/642/393/320 px, sin desbordamiento
horizontal y con scroll interno en todos los tamaños. Sin tracklist, datos ocupan
todo el ancho. El navegador integrado agotó el tiempo de respuesta; no se atribuye
una nueva inspección visual de biblioteca real ni de temas a esta revisión.

## F2.1: navegación de Sessions y cola (validada por el usuario)

`/sessions` permite explorar Año → carpeta de sesión → archivos MP3. Años y
sesiones ordenados por nombre descendente (con fecha `yyyy-MM-dd`, las más recientes
primero; sin fecha, por nombre, sin inferir cronología); MP3 por nombre ascendente.
La fecha en la carpeta es opcional. Admite varios MP3 en la misma carpeta,
extensión sin distinguir mayúsculas y nombres con espacios, acentos, `&` y `+`.
El `.txt` no se muestra ni interpreta todavía; la API identifica sus nombres
compatibles en `tracklists`. Las carpetas enlazadas y archivos
enlazados se excluyen igual que en Tracks; no hay exploración recursiva.

El botón añadir por archivo lo añade a la misma cola de Tracks sin iniciar/interrumpir
el audio; una URL ya presente no se duplica. Archivos homónimos de distinta
carpeta o biblioteca son entradas distintas. Desde Cola se puede reproducir,
saltar y quitar; la ficha muestra carpeta de sesión y datos básicos. Se incorpora
el streaming con Range, Play directo, onda progresiva y carátula incrustada
(ampliación expresa del 28/10/2026). La lectura del tracklist se deja para F2.2.
No busca carátulas externas ni es una playlist
persistente ni se guarda en BD. Añadir una carpeta completa no forma parte de F2.1.

### Preparación y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en `fase/f2-1-sesiones`,
perfil **DJ Tracks (Api + UI)** y F5. UI `http://localhost:5050/sessions`, API
`http://localhost:5247`. Mantener las rutas de Tracks y Sessions configuradas y
accesibles a la API; sesiones bajo `Año\Nombre de sesión\Nombre.mp3`
(fecha opcional en la carpeta).
No hace falta base de datos. FFmpeg debe estar disponible para la API también
para la onda de Sessions (PATH o `Waveform__BinaryFolder`); no es necesario
para explorar ni para el audio básico. Si cambia la variable de usuario,
reiniciar Visual Studio para heredarla.

- [ ] Abrir Sessions: años recientes primero; entrar en un año, una carpeta de
  sesión y ver solo sus MP3. Volver mediante las migas Años/año y «Volver a cargar»
  mantiene el nivel. Tracks y sus filtros siguen funcionando.
- [ ] Tags y duración correctos; tags ausentes muestran «Sin datos». Un MP3
  ilegible muestra aviso en su fila sin impedir ver/añadir los demás.
  Carpetas vacías muestran mensaje, sin error.
- [ ] Añadir dos MP3: aumenta contador sin arrancar ni interrumpir audio.
  Repetir el mismo desde Sessions no lo duplica. Mismo nombre en carpetas distintas
  o en Tracks y Sessions debe poder coexistir.
- [ ] Abrir Cola y reproducir una sesión: audio básico, pausa, volumen y seek
  operativos; título/datos y carpeta de sesión correctos. Onda y portada propias
  de la sesión, sin conservar las de Tracks; el tracklist aún no se muestra.
- [ ] Cola mixta Tracks/Sessions: anterior/siguiente y fin automático cambian
  correctamente, indicador activo actualizado con panel abierto. Al volver a un
  Track se recupera su onda/carátula. Probar shuffle/bucle, quitar actual y vaciar.
- [ ] Navegar entre Sessions, Tracks e Inicio conserva cola y audio. Recarga
  completa vacía la cola, como hasta ahora.
- [ ] Probar claro y oscuro en Light Green y al menos un tema distinto (por
  ejemplo Cyberpunk). Listado, migas, alertas, cola y ficha legibles; desplegar
  una lista larga, scroll y ventana estrecha sin tapar controles.
- [ ] Si la carpeta seleccionada desaparece o falla el almacenamiento, «Volver
  a cargar» muestra error y permite volver a Años/año; Configuración accesible.
  No cambiar ni borrar datos reales para provocar el error.

### Comprobaciones del agente en la entrega inicial (antes de ampliar onda/portada)

- `dotnet build DjTracks.slnx`: correcto, 0 errores y advertencias, incluida la
  versión final del panel. No se generaron tests unitarios.
- API con biblioteca sintética: años `2026,2025` y carpetas de sesión en orden
  descendente, MP3 en orden ascendente, `.MP3` admitido, `.txt` excluido, tags y
  aviso de archivo corrupto. Vacíos devuelven 200; sesión sin año/identificador
  con ruta y extensión no MP3 devuelven 400; carpeta/fichero ausentes 404;
  ajustes aún no creados 409, JSON de ajustes inválido 500, almacenamiento ausente
  503. Una junction se excluye y no permite abrir audio (404). Range bytes=4-9
  devuelve 206, Content-Range correcto y seis bytes.
- Navegador con MP3 sintéticos: navegación/migas/recarga, vacíos, tags y aviso
  de corrupto; añadir dos archivos sin iniciar audio y repetidos sin duplicar.
  URL con acento, `&` y `+` reproduce y permite seek. Fin real del audio avanza
  con la cola abierta y ficha actualizada. Mismo fichero en Tracks y Sessions
  coexiste; transición mixta anterior/siguiente/shuffle/bucle de cola retira y
  recupera la onda de Tracks sin errores de circuito. Añadir repetido conserva
  el mismo elemento audio y posición de 3 segundos.
- Carpeta sintética renombrada mientras se muestra: recargar presenta el error
  y Años permite recuperarse. Cierre del panel en español y procedencia
  `Sessions · año · carpeta` comprobados en la versión final.
- Capturas inspeccionadas a 642 px de ancho en Light Green y Cyberpunk, claro y
  oscuro: tabla, migas, textos y reproductor legibles sin desbordamiento de página.
  Cyberpunk se eligió desde Configuración; para comparar Light Green se cambió
  temporalmente el atributo de tema en el DOM de la prueba. No se han comprobado
  todos los temas ni tamaños, sonido por hardware ni biblioteca real.
- Se usó el MCP de Blueprint para DataTable y Sheet. No se tocaron los ajustes
  privados ni la biblioteca real; la eliminación de las clases vacías solicitada
  por el usuario se guarda en commit separado.
  Servicios y fixtures de comprobación retirados antes de la entrega.

Aceptación global del usuario registrada el 28/10/2026 con «todo ok, continua».
Las listas siguientes conservan el detalle de las entregas previas, no acreditan
comprobaciones individuales adicionales.

### Revisión: carpetas sin fecha y variantes de tracklist (28/10/2026)

Petición del usuario: admitir carpetas con y sin fecha, y tracklists llamados
`Nombre.txt`, `Tracklist.txt`, `Tracklist - Nombre.txt` o `Nombre - Tracklist.txt`.
`Nombre` puede coincidir con el MP3 sin extensión o con la carpeta completa.
Se admiten mayúsculas/minúsculas y varios candidatos simultáneos; no se selecciona
ni concatena ninguno automáticamente. Otros TXT y enlaces se excluyen. La detección
es por carpeta, no una asociación exclusiva por audio cuando hay varios MP3.
No se cambia el orden por nombre ni se implementa todavía la lectura de F2.2.

Comprobaciones nuevas (pendientes del usuario):

- [ ] En el arranque indicado arriba, abrir un año con carpetas `Nombre de la sesión`,
  `Otra sesión` y `2025-12-31 - Fin de año`: todas se pueden abrir, listar sus MP3,
  añadir a cola y reproducir. Repetir añadir no duplica.
- [ ] Con cada variante de TXT junto a un MP3, abrir
  `http://localhost:5247/api/library/sessions?year=2026&session=Nombre%20de%20la%20sesión`
  (adaptar año/nombre). `tracklists` incluye el nombre real de cada TXT compatible,
  también `.TXT`; varios simultáneos se conservan. `Notas.txt` y TXT en subcarpetas
  no aparecen. En la UI solo siguen apareciendo los MP3, sin tracklist visible.

Repetir navegación y reproducción con los nuevos nombres. La checklist anterior
de cola mixta y temas sigue pendiente; esta revisión no modifica componentes ni estilos.

Comprobado por el agente en esta revisión:

- `dotnet build DjTracks.slnx`: 0 errores y advertencias.
- API con biblioteca temporal aislada: carpetas con y sin fecha, orden por nombre,
  las cuatro variantes de TXT individualmente y coexistiendo, extensión `.TXT`,
  coincidencia por nombre completo de carpeta y por nombre de MP3 distinto al
  de la carpeta. `Notas.txt` y TXT en subcarpetas excluidos; `tracklists` vacío
  en los niveles de años/carpetas. Streaming Range 206 con seis bytes en las
  tres carpetas comprobadas. Los MP3 sintéticos de esta revisión son bytes de
  prueba: no se atribuye reproducción sonora ni validación visual nueva.
- Consultada documentación .NET mediante context7 para enumeración y comparación
  ordinal de nombres. Sin ajustes privados modificados; API temporal detenida
  y biblioteca temporal retirada después de comprobar.

### Revisión: Play, onda y carátula de Sessions (28/10/2026)

El usuario reporta ausencia de Play y onda y carátulas incorrectas. Se amplía
expresamente F2.1: botón Play directo junto a añadir, endpoints de onda progresiva
y carátula incrustada del MP3, conectados tanto al reproducir como al añadir.
Se reutilizan generador/caché y lectura de carátula de Tracks. Ausencia de imagen
muestra «Sin carátula», carga/error y reintento funcionan también para sesiones.
No se buscan JPG/PNG externos ni se modifica el audio. F2.2 conserva el tracklist.

Comprobaciones del agente:

- Compilación completa: 0 errores/advertencias. Sin tests nuevos.
- Biblioteca aislada con MP3 sintéticos de dos minutos: portada PNG extraída
  idéntica a la incrustada, ausencia de portada devuelve null, corrupto 503,
  rutas inválidas 400 y ausentes 404 en audio/onda/portada.
  Primera onda: 65 bloques NDJSON, 1024 picos y finalización; caché posterior:
  un bloque completo. La portada de Tracks sigue devolviendo la misma imagen.
- Navegador: Play inicia audio real (`paused=false`, tiempo avanza), imagen
  cargada y canvas con onda dibujada. Añadir repetido conserva elemento audio y
  contador; añadir otra sesión no interrumpe. Anterior/siguiente actualizan onda
  y portada; sesión sin imagen elimina portada anterior y muestra «Sin carátula».
  Seek desde onda a 25 % sitúa audio en unos 30 s de 120 s. Transición a Tracks y
  vuelta a Sessions conserva onda propia y portada/ausencia correspondiente.
- Capturas inspeccionadas de Cyberpunk en oscuro y claro: Play/añadir, portada,
  ficha y onda legibles. Tema cambiado temporalmente en DOM y modo con botón.
  No se valida sonido por hardware, biblioteca real ni imágenes externas.
  Servicios y biblioteca temporal retirados después de comprobar, sin tocar ajustes privados.

Checklist nueva y a repetir (pendiente del usuario):

- [ ] Detener y arrancar de nuevo **DJ Tracks (Api + UI)** en Visual Studio 2026,
  F5; recargar completamente `http://localhost:5050/sessions` para renovar también
  las URLs de la cola en memoria (se vacía). API `http://localhost:5247`.
  Ruta Sessions accesible, MP3 válidos y FFmpeg disponible para la API.
- [ ] Abrir año/carpeta y pulsar Play: inicia esa sesión sin abrir Cola; añadir
  sigue sin interrumpir. Play tras añadir no crea duplicados.
- [ ] Con una sesión larga sin caché, la onda se dibuja progresivamente y permite
  seek con clic/flechas; al volver a reproducir carga desde caché.
- [ ] Sesión con portada incrustada muestra su imagen; otra sin portada muestra
  «Sin carátula» y no la anterior. Cambiar rápidamente entre sesiones y Tracks
  no intercambia imágenes/ondas. Si falla la imagen, aparece aviso/reintento sin
  parar el audio. Las imágenes externas no se leen.
- [ ] Repetir cola mixta, anterior/siguiente y fin automático con el panel abierto:
  entrada activa, onda y carátula se actualizan juntas.
- [ ] Repetir claro/oscuro en Light Green y otro tema: ambos botones, onda y ficha
  visibles/legibles, incluida ventana estrecha.

Revisión aceptada globalmente por el usuario el 28/10/2026 con «todo ok, continua».

## Migración a Blazor Blueprint (transversal, tras F1.6)

Sustituye MudBlazor por los componentes estilados de Blazor Blueprint 4.1 (`Bb*`) en
`DjTracks.UI`, con el tema "Light Green" de tweakcn en `wwwroot/theme.css` (claro y oscuro)
y un selector de modo en la cabecera. Sin preferencia guardada se sigue la del sistema.
No cambia la API ni la lógica: se mantienen textos, `aria-label` y comportamiento de F0.1–F1.6.
Añade `.mcp.json` con el servidor MCP de Blazor Blueprint (ejecutado en WSL).

Equivalencias principales: barra superior y panel izquierdo con HTML y CSS propios;
cola → `BbSheet`; Ahora suena → `BbCard`; filtros → `BbCollapsible` + `BbMultiSelect`;
tabla de Tracks → `BbDataTable` sin buscador ni paginación; Configuración → `BbField`/`BbInput`;
progreso de onda → `BbProgress`; carga indeterminada → `BbSpinner`; iconos Lucide.
La forma de onda usa `--primary` y `--muted-foreground` y se redibuja al cambiar de modo.

### Comprobaciones del agente

- `dotnet build DjTracks.slnx`: correcto, 0 errores y 0 advertencias.
- API y UI arrancadas con los perfiles `http`: `/`, `/tracks`, `/settings`, `theme.css`,
  `blazorblueprint.css` y `theme-init.js` devuelven 200.
- Navegador integrado (sin biblioteca configurada en el worktree): navegación, botón de cola,
  selector de modo con etiqueta en español, filtros plegados por defecto, mensaje de error y
  enlace a Configuración en `/tracks`. En `/settings`, guardar vacío muestra la alerta y
  "Introduce una ruta." bajo los cinco campos (`aria-invalid`).
- Modo: sin `bb-theme` guardado se aplica el del sistema (oscuro en la prueba); al pulsar el selector
  cambia la clase `dark` de `<html>` y se guarda en `localStorage`. Radio del tema: 1rem.
- Servidor MCP probado desde WSL (Node 24 con nvm): responde y devuelve documentación de componentes.
- **No** se han podido tomar capturas: el aspecto visual, la reproducción real, la onda, la cola
  con canciones y los multiselect abiertos quedan pendientes del usuario.

### Preparación y checklist del usuario

En Visual Studio 2026, abre `DjTracks.slnx`, selecciona el perfil **DJ Tracks (Api + UI)** y
pulsa F5. Abre `http://localhost:5050`. Usa la biblioteca y los ajustes reales ya configurados.

1. **Tema por defecto**: en una ventana privada, el modo coincide con el del sistema operativo.
2. **Selector**: el botón sol/luna de la cabecera alterna claro/oscuro sin recargar; al recargar
   se conserva la elección. Colores verde lima de "Light Green" en botones primarios y bordes redondeados.
3. **Cabecera y layout** (F0.1): enlaces Inicio, Tracks, Sessions y Remember con el activo resaltado;
   panel izquierdo de playlists (se oculta por debajo de 960 px); barra inferior fija.
4. **Configuración** (F0.2): carga las rutas guardadas; un error de ruta aparece bajo su campo;
   "Guardar rutas" muestra el aviso verde; escribir de nuevo lo oculta; "Volver a cargar" funciona.
5. **Tracks** (F1.1/F1.2): navegación Años → Estilo → tabla con Fichero, Título, Artista, Álbum,
   Duración y acciones; avisos de tags en la columna Fichero. Despliega "Filtros": se cargan las
   opciones y los tres multiselect permiten elegir varios valores; "Aplicar filtros" añade las
   columnas Año y Estilo; "Limpiar filtros y volver a años" restablece todo.
6. **Reproductor y onda** (F1.3/F1.4): reproduce una canción; se ve la barra de progreso mientras
   se genera la onda; la onda se pinta en verde (reproducido) y gris (pendiente), se puede buscar
   con clic y flechas, y cambia de color al alternar el modo.
7. **Cola** (F1.5): "Cola (n)" abre un panel lateral derecho; añadir, reproducir, quitar, vaciar,
   aleatorio y bucle funcionan; el panel cubre la barra inferior y se cierra con X, Escape o fuera.
8. **Ahora suena** (F1.6): tarjeta con carátula o icono de disco, datos y aviso en ambos modos.
9. **Contraste**: textos legibles en ambos modos (cabecera, tabla, barra inferior, alertas).

### Limitaciones conocidas

- El servidor MCP necesita WSL con Ubuntu y Node instalado con nvm; con Node en Windows basta
  cambiar el comando de `.mcp.json` (ver `ARQUITECTURA.md`, sección 8).
- Algunos componentes de Blueprint traen textos internos en inglés; se han pasado en español los
  visibles y los `aria-label` usados.
- La fuente Inter se carga desde Google Fonts; sin conexión se usa la fuente del sistema.
### Revisión: selector de temas (28/10/2026)

Petición del usuario tras validar la migración: elegir el tema en Configuración, conservando
"Light Green" y añadiendo Radioactive, Cyberpunk, Agentica Node, Bugchud!, Cyberpook y ESLinks.

- Nueva tarjeta "Tema de la interfaz" en Configuración (`BbSelect`). El cambio es inmediato.
- Se guarda en la cookie `djt-theme` (por navegador). `App.razor` la lee y renderiza
  `data-app-theme` en `<html>`, por lo que se mantiene al recargar y al navegar sin parpadeo.
- El modo claro/oscuro sigue siendo independiente (botón de la cabecera) y funciona con todos los temas.
- Cada tema aplica sus colores, radio y fuente (Geist, Afacad, Space Grotesk, JetBrains Mono… desde Google Fonts).
- La onda se redibuja también al cambiar de tema.
- Se elimina el ajuste `DefaultRadius` de `Program.cs`: el radio de cada tema lleva `!important` en `theme.css`.

Comprobado por el agente: `dotnet build DjTracks.slnx` con 0 errores y 0 advertencias. En el
navegador integrado, el selector muestra los 7 temas. Al elegir Cyberpunk cambian `data-app-theme`,
la cookie, `--primary`, `--radius` (0.5rem) y la fuente (Geist). Tras recargar y navegar a Tracks se
mantiene, con modo oscuro y claro correctos (captura de Cyberpunk oscuro revisada).

Checklist del usuario (perfil **DJ Tracks (Api + UI)**, F5, `http://localhost:5050/settings`):

1. La tarjeta "Tema de la interfaz" muestra "Light Green" la primera vez.
2. Elige cada tema: la interfaz cambia al momento (colores, bordes y tipografía) sin recargar.
3. Con cada tema, alterna claro/oscuro con el botón de la cabecera: ambos modos se ven bien y son legibles.
4. Recarga (F5) y navega a Tracks e Inicio: se conserva el tema elegido sin parpadeo del anterior.
5. Con una canción sonando, cambia de tema: la onda adopta los colores nuevos.
6. Abre la cola y un desplegable de filtros: paneles y listas usan el tema elegido.
7. Vuelve a "Light Green": queda como antes del cambio.

No hace falta repetir el resto de comprobaciones de la migración.
## F1.3: reproductor básico

La tabla de Tracks permite iniciar una canción desde su fila. La barra inferior
muestra el título y artista y usa los controles nativos de audio del navegador para
play/pausa, volumen y posición. La API ofrece `GET /api/streaming/tracks` por
año, estilo y nombre de fichero (no acepta rutas locales del cliente), valida los
identificadores y transmite `audio/mpeg` con soporte HTTP Range para el seek.
La reproducción permanece fuera del alcance de la cola, la forma de onda y las
estadísticas.

### Comprobaciones del agente

- `dotnet build DjTracks.slnx`: correcto, 0 errores y 0 advertencias.
- Biblioteca aislada y temporal: una petición `Range: bytes=4-9` devolvió 206,
  `Content-Range: bytes 4-9/256` y seis bytes; ruta inválida devolvió 400 y fichero
  inexistente 404.
- Navegador con la API y UI aisladas: navegación año → estilo → canción, botón
  Reproducir actualiza título y URL del audio, y los controles nativos aparecen en
  la barra inferior. La fixture era deliberadamente bytes sintéticos no decodificables:
  el agente no verificó sonido ni seek real con un MP3 válido; esa comprobación se
  confirmó en la validación manual del usuario abajo.
- No se accedió a la biblioteca real ni a `App_Data/settings.json`; los datos de
  comprobación fueron temporales y deben retirarse al cerrar la validación.

### Preparación y checklist del usuario

En Visual Studio 2026, abre `DjTracks.slnx`, selecciona el perfil **DJ Tracks
(Api + UI)** y pulsa F5. Abre `http://localhost:5050/tracks`. La ruta de Tracks
configurada debe estar disponible para el proceso de la API y contener archivos
MP3 bajo `Año/Estilo/`; no es necesaria una base de datos. No cambies ajustes ni
la biblioteca para esta comprobación.

- [x] Navega a un año y un estilo (o aplica filtros) y pulsa el icono Reproducir
  de una canción. Debe comenzar el audio y la barra inferior debe mostrar su
  título y artista.
- [x] En la barra inferior, pausa y reanuda: el sonido debe detenerse y continuar.
- [x] Cambia el volumen y usa la barra de tiempo para adelantar/retroceder; el
  sonido debe reflejar el volumen y la posición elegidos.
- [x] Reproduce otra canción desde otra carpeta o desde resultados filtrados: el
  reproductor debe cambiar al nuevo archivo y mantener sus controles operativos.
- [x] Comprueba que la barra no tapa el contenido en una ventana estrecha.
- [ ] Opcional: en las herramientas de red del navegador, una petición de audio
  con `Range` debe recibir 206 Partial Content durante el seek.

Validación manual del usuario: «Todo ok, continúa» (27/10/2026). El usuario
confirma la entrega F1.3 y autoriza mezclar el PR #7 antes de continuar con F1.4.

### Limitaciones conocidas

- Los controles y los mensajes de formato de audio dependen del navegador. La
  fase no añade una cola, onda, reproducción automática del siguiente track,
  estadísticas, ni soporte para Sessions/Remember.

## F1.6: ficha de «ahora suena» (validada por el usuario)

Confirmación global del 28/10/2026: «Todo ok. Mezcla el pr y de momento para.».
Se registra la validación y autorización de merge, sin dar por realizadas
comprobaciones individuales adicionales. No continuar a F2.1 hasta nueva petición.

La zona principal muestra la canción seleccionada sin sustituir el explorador.
La ficha sigue reproducción directa, anterior/siguiente, cambio automático,
shuffle, bucle y eliminación desde la cola. Muestra título (o fichero si falta),
artista, álbum, duración, fichero y año/estilo de las carpetas.

La portada procede únicamente de imágenes incrustadas en el MP3, preferentemente
la frontal. No hay búsquedas externas, imágenes de carpeta ni modificación de
tags. JPEG/PNG/GIF/WebP admitidos. Sin imagen se indica «Sin carátula»; un error
de lectura/formato muestra aviso y permite reintentar sin detener el audio.
Los tags básicos son la instantánea del listado al añadir la canción; si se
editan externamente, vaciar la cola y volver a cargar la biblioteca para renovarlos.
La ficha sigue la selección del reproductor; no indica si el audio está pausado.

### Preparación y checklist del usuario

Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en `fase/f1-6-ahora-suena`,
perfil **DJ Tracks (Api + UI)** y F5. UI `http://localhost:5050/tracks`, API
`http://localhost:5247`. Mantener la biblioteca ya configurada y FFmpeg por
`PATH` o `Waveform__BinaryFolder`; no se necesita base de datos. Para comprobar
todos los estados, usar MP3 con carátula incrustada y otros sin carátula/tags.

- [ ] Antes de reproducir, la ficha invita a seleccionar una canción. Añadir a
  la cola sin reproducir no debe seleccionar una ni cargar una portada.
- [ ] Reproducir un MP3 con carátula: imagen correcta, título/artista/álbum,
  duración y nombre de fichero correctos; año/estilo coinciden con las carpetas.
  La imagen no se deforma. No se pierde el listado ni los filtros.
- [ ] Probar un archivo sin portada y otro sin tags: «Sin carátula», «Sin datos»
  en los campos ausentes y nombre del fichero como título. Nunca queda la imagen
  de la canción anterior.
- [ ] Cambiar con anterior/siguiente, desde el panel y por fin automático:
  ficha, audio, onda e indicador de cola corresponden a la misma canción.
  Probar cambios rápidos y shuffle/bucles: no aparece una portada atrasada.
- [ ] Navegar a Inicio y volver: ficha y cola se conservan sin reiniciar audio.
  Quitar actual selecciona la siguiente ficha; vaciar vuelve al estado sin canción.
- [ ] Pausa/reanudación, volumen y seek siguen funcionando. Sin duplicados,
  icono activo actualizado y cola fija al hacer scroll.
- [ ] Ventana estrecha y títulos largos: carátula/datos legibles y sin tapar
  contenido ni últimos controles del listado. El panel izquierdo de playlists
  (todavía vacío) se repliega bajo el breakpoint mediano de MudBlazor y se
  mantiene visible en escritorio.
- [ ] Si ocurre un error de carátula, ver aviso y botón «Reintentar carátula»:
  el audio sigue independiente. Al solucionar el archivo y reintentar, se recupera.

### Comprobaciones del agente

- `dotnet build DjTracks.slnx`: correcto, 0 errores y advertencias.
- Biblioteca/configuración aisladas con MP3 sintéticos: endpoint de portada PNG
  y JPEG devuelve 200 con URL de datos de imagen; sin portada devuelve 200 con
  `dataUrl: null`. MP3 corrupto devuelve 503, formato de imagen BMP no admitido
  400, identificador con ruta 400 y fichero inexistente 404. Audio Range conserva
  206 con `Content-Range` correcto y la onda sigue sirviendo NDJSON (200).
- Navegador: carátulas PNG/JPEG decodificadas y datos correctos; archivo sin tags
  muestra nombre y «Sin datos», sin conservar la imagen anterior. Añadir a cola
  no selecciona canción y no duplica. Anterior/siguiente, cambio desde panel,
  fin real del audio, bucle de cola, shuffle, cambios rápidos, quitar actual y
  vaciar mantienen la ficha coherente con el audio y el indicador de la cola.
- Error de lectura visible en la ficha; sustituir la fixture corrupta por un
  MP3 válido y pulsar Reintentar recupera su imagen. Los tags básicos siguen
  siendo la instantánea del listado, tal como se describe arriba.
- Navegar a Inicio conserva el mismo elemento audio y la ficha. Inspección visual
  a 393 × 768: ficha de 351 px, portada de 180 × 180 sin deformación y datos
  legibles en columna, con el panel izquierdo replegado. No se ha comprobado
  hardware de sonido ni biblioteca real. Validación de escritorio pendiente.
- No se generaron tests unitarios ni se modificaron ajustes/biblioteca privados.
  Los cambios ajenos en ambos `Class1.cs` se mantienen fuera de los commits.
  Los servicios y las fixtures temporales de esta comprobación se retiraron.

Validación global del usuario recibida. Merge autorizado; continuación a F2.1
expresamente pausada.

## F1.5: cola de reproducción (validada por el usuario)

Confirmación global del 28/10/2026: «Todo ok, continúa». Acepta la entrega y sus
revisiones y autoriza mezclar el PR #9 y continuar con F1.6.

La cola reside en `AudioPlayerState`, con alcance de sesión interactiva de la UI:
se conserva al navegar dentro de la aplicación, no se guarda en disco ni se
comparte con otras pestañas y una recarga completa inicia otra sesión.
No necesita un endpoint ni base de datos.

- «Añadir a la cola» agrega una entrada sin interrumpir el audio; si el archivo
  ya está en la cola, no lo añade ni reinicia la reproducción. «Reproducir» selecciona su entrada existente o
  la añade si no estaba; pulsarla de nuevo reinicia la canción.
- «Cola (N)» abre el panel derecho. Permite iniciar cualquier entrada, quitarla
  y vaciar la cola. Quitar la entrada actual reproduce la siguiente en el orden
  de reproducción; si era la última, reproduce la anterior disponible. Vaciar
  detiene el audio y retira la onda.
- Anterior/siguiente recorren la cola. Sin pista activa, siguiente inicia la
  primera. Sin bucle, los controles se deshabilitan en los extremos y al acabar
  la última canción se detiene la reproducción.
- Shuffle baraja el recorrido una vez, manteniendo la pista actual al principio.
  Cada entrada se recorre una vez antes de llegar al final. Las entradas nuevas
  se incorporan al final del recorrido. Desactivarlo recupera el orden de adición.
  El panel conserva siempre el orden de adición.
- Bucle alterna **no → cola → canción → no**. «Cola» vuelve al principio al
  terminar; «canción» repite la actual al terminar. Anterior/siguiente permiten
  cambiar de canción también con bucle de canción.

### Preparación y checklist del usuario

En Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx` en `fase/f1-5-cola`, elegir
**DJ Tracks (Api + UI)** y pulsar F5. Abrir `http://localhost:5050/tracks`
(API `http://localhost:5247`). Se necesitan al menos tres MP3 válidos bajo
`Año/Estilo/` en la biblioteca ya configurada y FFmpeg disponible para la API
mediante `PATH` o `Waveform__BinaryFolder`. No se necesita base de datos.

- [ ] Añadir tres canciones con el nuevo botón de cola: aumenta el contador,
  sin iniciar ni interrumpir el audio. Abrir «Cola (3)» y verificar las entradas.
- [ ] Reproducir una entrada del panel y probar anterior/siguiente: cambian
  audio, título, entrada resaltada y onda. Pausa, volumen y seek siguen funcionando.
- [ ] Con bucle desactivado, dejar acabar una canción: pasa a la siguiente; al
  acabar la última se detiene. Los controles se deshabilitan en los extremos.
- [ ] Activar shuffle y recorrer las tres entradas: no se repiten antes de llegar
  al final. Desactivarlo: vuelve el orden de adición.
- [ ] Bucle de cola: al acabar la última vuelve a la primera. Bucle de canción:
  al terminar se reinicia la misma; anterior/siguiente aún cambian de canción.
- [ ] Quitar una entrada no activa: no interrumpe el audio. Quitar la actual:
  reproduce otra disponible. Vaciar: desaparecen audio y onda; contador cero.
- [ ] Añadir varias veces el mismo archivo, desde explorador y filtros: solo hay
  una entrada y el contador no aumenta; no cambia la pista ni su posición.
  Archivos distintos con el mismo título sí pueden coexistir. Quitar el archivo
  permite volver a añadirlo. Navegar a Inicio y volver: se conserva la cola.
- [ ] Mantener la cola abierta al cambiar con anterior/siguiente y al acabar
  automáticamente una canción: el icono activo pasa inmediatamente a la nueva
  entrada sin cerrar ni reabrir el panel. Probar también shuffle y bucle de cola.
- [ ] En ventana estrecha, comprobar panel, cierre, controles y onda sin que el
  reproductor tape las últimas filas. Una recarga completa vacía la cola.
- [ ] Nueva revisión de scroll: con una lista larga y la cola abierta, desplazar
  la página verticalmente. El panel permanece fijo a la derecha; si la cola
  supera la altura disponible, se desplaza su contenido para acceder al final.
  Cerrar y volver a abrir debe seguir funcionando, también en ventana estrecha.

### Comprobaciones del agente

Revisión del 27/10/2026 solicitada por el usuario: no admitir archivos repetidos
y corregir el icono activo que quedaba desactualizado con el panel abierto.
La comprobación anterior de duplicados queda sustituida por la checklist nueva.
Repetir anterior/siguiente, avance automático, shuffle, bucle y quitar/vaciar;
son nuevas las comprobaciones de rechazo de duplicados y del indicador en vivo.

Segunda revisión del 27/10/2026: el usuario informa de que el panel sube con la
página. `PlaybackQueue` pasa al interior de `MudLayout` para que MudBlazor aplique
su posicionamiento fijo y desplazamiento interno. Incluida en la aceptación global.

- Segunda revisión comprobada: compilación en salida aislada, 0 errores y
  advertencias (la salida normal estaba bloqueada por la depuración activa,
  que no se detuvo). Navegador de 642 × 1020: con altura de página ampliada
  temporalmente desde las herramientas del navegador y scroll vertical de
  800 px, el panel conserva `position: fixed`, borde superior 0 y borde derecho
  alineado con el viewport. Simulando contenido largo, el panel admite scroll
  interno de 500 px sin moverse; cerrar y reabrir funciona sin error de circuito.
  No se modificaron datos ni ajustes; pendiente comprobar con una cola real larga.
- Revisión comprobada: compilación completa, 0 errores y advertencias. Navegador
  con dos MP3 sintéticos distintos y el mismo título: se mantienen dos entradas,
  añadir otra vez el mismo archivo no aumenta el contador ni recrea el audio ni
  cambia su posición. Tras quitarlo se puede volver a añadir.
- Con el panel abierto, el icono activo se actualiza al usar anterior/siguiente,
  al finalizar realmente el audio, con shuffle, al volver al inicio por bucle de
  cola y al quitar la pista actual. Vaciar retira las entradas y el audio, sin
  error de circuito. Pendiente repetir con la biblioteca real del usuario.
- Compilación completa correcta con 0 errores y 0 advertencias.
- Navegador con API, ajustes y tres MP3 sintéticos aislados: añadir sin iniciar,
  reproducción, anterior/siguiente, avance mediante evento de fin y fin real del
  audio, shuffle recorriendo tres entradas distintas, reinicio de la canción en
  bucle, vuelta al inicio con bucle de cola, quitar actual y vaciar. La aceptación
  de duplicados de la entrega inicial queda revocada por esta revisión.
- Onda renderizada y seek por clic conservados tras cambiar de pista; el circuito
  Blazor no muestra error. Inspección en ventana estrecha: reproductor de 167 px
  y reserva inferior de 300 px en el contenido.
- No se ha comprobado sonido con hardware ni la biblioteca real. No se generaron
  tests unitarios. Los procesos y datos sintéticos se retiraron tras comprobar.

## F1.4: onda interactiva de Tracks (validada por el usuario; PR #8 mergeado)

La API genera 1024 picos por canción decodificando PCM estéreo a 44,1 kHz con
FFmpegCore por pipe, sin escribir WAV intermedio. Durante la primera generación,
envía bloques NDJSON de 16 picos y la UI los pinta inmediatamente; al terminar
persiste el resultado completo en caché JSON en
`src/DjTracks.Api/App_Data/Waveforms`, que no se versiona. La caché se reutiliza
mientras coincidan longitud y fecha de modificación del MP3; una modificación
del archivo obliga a regenerarla. El endpoint de onda comparte la resolución
segura de ruta con el streaming y valida año, estilo y nombre de archivo.

En la barra inferior, la onda sigue el progreso de audio y permite buscar con
clic o con flechas; Inicio/Fin llevan al comienzo/final. Se conservan los
controles nativos de reproducción, pausa, volumen y tiempo.

### Comparación de generadores

Medición temporal con FFmpeg 9.0.2, MP3 sintéticos estéreo y 1024 picos:

| Duración | NAudio/NLayer | FFMpegCore por pipe | Diferencia máxima de pico |
|---|---:|---:|---:|
| 3 minutos | 2264 ms | 591 ms | 0,0000 |
| 1 hora | 28070 ms | 10422 ms | 0,0107 (media 0,0001) |

Se mantiene FFMpegCore por rendimiento y porque el pipe elimina los WAV
temporales. NAudio se descarta para producción; la diferencia máxima observada
en una de las 1024 celdas del MP3 de una hora fue 0,0107, con diferencia media
0,0001. No se distribuye FFmpeg con la aplicación.

### Requisitos y checklist del usuario

En Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx`, seleccionar **DJ Tracks
(Api + UI)** y pulsar F5. UI: `http://localhost:5050/tracks`; API:
`http://localhost:5247`. La biblioteca ya configurada debe ser accesible por la
API y contener MP3 válidos bajo `Año/Estilo/`. Instalar FFmpeg para Windows en el
equipo donde corre la API y añadir su carpeta a `PATH`; alternativamente, definir
`Waveform:BinaryFolder` (por ejemplo, la carpeta que contiene `ffmpeg.exe`) en
la configuración de la API. No hace falta base de datos. No modificar el JSON de
ajustes ni la biblioteca para esta comprobación.

- [ ] Reproducir una canción sin caché (idealmente un mix largo): aparecen bloques
  de la onda progresivamente mientras se genera, el indicador de avance progresa
  y los controles nativos siguen operativos. La reproducción del audio no espera
  a que termine el cálculo.
- [ ] Hacer clic en varios puntos de la onda: el audio salta a esas posiciones y la parte resaltada sigue el progreso. Con la onda enfocada, probar flechas, Inicio y Fin.
- [ ] Cambiar a otra canción: título, audio y onda corresponden a la nueva pista.
- [ ] Recargar la pista o reiniciar la API y volver a reproducirla: la onda aparece desde la caché; no se pierde el audio ni sus controles.
- [ ] Repetir con un mix de una hora o más: la onda cubre toda la duración, permite saltar a un punto lejano y el audio continúa desde allí.
- [ ] En una ventana estrecha, comprobar que la onda y los controles siguen visibles y no tapan el contenido.
- [ ] Si FFmpeg no está disponible, la reproducción básica debe seguir funcionando y la UI debe mostrar que no se pudo generar la onda; tras instalar/configurar FFmpeg, recargar debe generarla.

### Comprobaciones del agente y límites

- API con MP3 sintético de una hora, sin caché previa: llegaron 65 bloques
  NDJSON (64 bloques de 16 picos y el cierre); el primer bloque se recibió a los
  0,363 s, la generación acabó en 10,395 s y se cubrieron los 1024 picos. La
  siguiente petición usó la caché y llegó en un solo bloque (9 ms).
- UI en navegador con la fixture sintética de una hora: el canvas mostró primero
  una parte de la onda y los píxeles dibujados aumentaron en lecturas sucesivas
  hasta completar la forma; el indicador de avance desapareció al terminar.
- Los códigos HTTP de petición inválida y pista inexistente siguieron siendo 400
  y 404 antes de iniciar la respuesta en streaming.
- Incidencia de validación reportada por el usuario: se muestra el reproductor
  nativo y el mensaje de que no se pudo generar la onda. Se comprobó que FFmpeg
  no estaba disponible en el `PATH` del entorno de desarrollo; se instaló
  FFmpeg 9.0.2 y se configuró `Waveform__BinaryFolder` como variable de entorno
  local del usuario. La decodificación de un MP3 sintético a PCM se verificó
  correctamente. Falta reiniciar Visual Studio/API y repetir la comprobación
  visual con la biblioteca real.
- `dotnet build DjTracks.slnx`: correcto, 0 errores y 0 advertencias.
- Benchmark sintético a 44,1 kHz y 1024 picos: en 3 minutos NAudio tardó 2264 ms
  y FFMpegCore por pipe 591 ms; en 1 hora, 28070 ms y 10422 ms. Para una hora,
  diferencia máxima 0,0107 en una celda y media 0,0001.
- API aislada: MP3 válido devuelve 200 y 1024 picos; primer cálculo de un track de
  20 segundos en 2683 ms, caché repetida en 26 ms. Al sustituir el MP3 por otro
  de 9 segundos se regeneró la caché y devolvió la nueva duración.
- Generador de producto con fixture sintética de una hora (41,2 MB): 1024 picos,
  duración 3600,07 s, sin celdas vacías, cálculo en 13860 ms y caché repetida en
  49 ms. La fixture no representa una mezcla musical real.
- Errores/API: traversal 400, canción inexistente 404. Sin FFmpeg configurado,
  la onda devuelve 503 y el streaming conserva HTTP 206 para una petición Range.
- Navegador con dos MP3 sintéticos válidos: onda renderizada en la barra inferior,
  progreso sincronizado, clic al 25 % desplazó el audio a 1,75 s de 7 s y
  ArrowRight avanzó 5 s; cambiar de pista actualizó título, audio y onda. Los
  controles nativos siguieron visibles. No se verificó sonido con hardware.
- Las comprobaciones usaron API/UI y ajustes aislados en carpeta temporal. No se
  ha usado ni modificado el JSON privado ni la biblioteca real; la validación
  manual visual con la biblioteca real y un mix corresponde al usuario. Las
  fixtures, cachés, harness y binarios FFmpeg temporales se retiraron al terminar.
- No se han generado pruebas unitarias. La caché identifica cambios por tamaño y
  fecha de modificación; no calcula hash del contenido MP3. Requiere FFmpeg
  instalado/configurado en el servidor API; no incluye binarios ni trata Docker
  (F6.1).

## Refactor Vertical Slices + Result + FluentValidation (validado por el usuario)

Cambios: las tres llamadas existentes (`GET /api/library/tracks`, `GET /api/settings`,
`PUT /api/settings`) siguen el flujo UI → HTTP → endpoint → validador → handler →
Infrastructure → `Result` → HTTP. Se elimina `weatherforecast`. Rutas, JSON y
mensajes al usuario se mantienen; diferencias conocidas:

- Fichero de ajustes inaccesible: ahora 503 (antes 500). Mismo mensaje.
- Error de JSON de ajustes en `/tracks`: ahora muestra el mensaje común de ajustes
  («El JSON de ajustes es inválido. Corrígelo o restaura una copia…»).
- API caída en `/settings`: el mensaje ya no incluye «para confirmar los ajustes».
- Al guardar ajustes, si hay rutas vacías o relativas solo se muestran esos errores;
  las comprobaciones de disco (existe/legible/escribible) aparecen al corregirlos.

### Comprobaciones del agente (27/10/2026)

- `dotnet build DjTracks.slnx`: 0 errores, 0 advertencias.
- API con datos temporales: 200, 400 (validador y disco), 404, 409 y 500 con los
  mensajes esperados.
- UI en navegador: errores por campo en `/settings`, guardado correcto, navegación
  Año → Estilo → canciones, carpeta eliminada (404) y API detenida.

### Checklist del usuario

Preparación: abrir `DjTracks.slnx` de esta rama en Visual Studio 2026, perfil
**DJ Tracks (Api + UI)**, F5. UI `http://localhost:5050`.

- [ ] `/settings` carga las rutas guardadas.
- [ ] Vaciar un campo y guardar → alerta «Revisa las rutas indicadas.» y «Introduce una ruta.» bajo el campo.
- [ ] Ruta relativa (p. ej. `musica`) → «Introduce una ruta absoluta del servidor (local o de red).».
- [ ] Ruta absoluta inexistente → «La carpeta no existe o el proceso de la API no puede leerla.».
- [ ] Rutas correctas → «Rutas validadas y guardadas en el servidor.».
- [ ] `/tracks` lista años → estilos → canciones como antes, con tags y duración.
- [ ] Renombrar una carpeta de estilo y pulsar «Volver a cargar» dentro de ella → «La carpeta seleccionada ya no existe. Vuelve al nivel anterior.».
- [ ] Detener solo la API y recargar `/tracks` → «No se pudo contactar con la API…».
- [ ] Opcional: `http://localhost:5247/api/library/tracks?style=Tribal` → 400 «Selecciona un año antes del estilo.».

## F1.2: filtros de Tracks (funcionalidad validada en PR #5; port de arquitectura)

La implementación funcional y su checklist fueron validadas globalmente por el
usuario en la rama `fase/f1-2-filtros`. El port sobre PR #6 se incorpora al mismo
PR #5, siguiendo `ARQUITECTURA.md`, por autorización del 27/10/2026.
La revisión con biblioteca real del port no se presenta como realizada. En esta
entrega, F1.3 se implementa en una rama separada, sin alterar la validación pendiente
del usuario sobre la biblioteca real.

El panel «Filtros» empieza plegado y ofrece multiselección de años, estilos/grupos
y subestilos. Los valores se mantienen como borrador hasta «Aplicar filtros»;
las alternativas dentro de un campo se combinan con OR y los campos entre sí con
AND. Un campo vacío significa todos. Day/Night son grupos separados de
Instrumental/Vocal; el alias `Night Intrumental` se clasifica como Night +
Instrumental. Estilos sin subestilo (por ejemplo Technohouse y Tribal) aparecen
como grupos propios; al combinarlos con Instrumental/Vocal no hay coincidencias.
Los resultados incluyen año y estilo reales, no duplican canciones ante valores
repetidos, y se puede recargar la combinación aplicada, limpiar y volver al
explorador Año → Estilo → canciones.

En el port, `GET /api/library/tracks/filter-options` y
`GET /api/library/tracks/search` son slices separados con handlers `Result`,
validación FluentValidation y llamadas desde `HttpClientResultExtensions` en el
code-behind. El endpoint original de exploración se conserva.

### Preparación y checklist para validar el port

En Visual Studio 2026 (.NET 10), abrir `DjTracks.slnx`, seleccionar **DJ Tracks
(Api + UI)** y pulsar F5. UI: `http://localhost:5050/tracks`; API:
`http://localhost:5247`. Se usan las rutas Tracks ya guardadas, accesibles por
el proceso de la API, organizadas como `Año/Estilo/*.mp3`; no hace falta BD.
No modificar la biblioteca ni el JSON privado. Si faltan combinaciones para
probar, usar carpetas y archivos sintéticos desechables en una configuración
aislada. Para detener solo API, iniciar los dos proyectos por separado con sus
perfiles `http`.

- [ ] Abrir `/tracks`: «Filtros» está plegado y sigue funcionando Año → Estilo → canciones. Abrir el panel: años y grupos reales; Day/Night separados de Instrumental/Vocal.
- [ ] Aplicar un año + Day y todos los subestilos: solo canciones Day de ese año. Cambiar a Vocal y aplicar: solo Day Vocal. Repetir con Night e Instrumental; incluir `Night Intrumental` si existe.
- [ ] Elegir varios años, ambos grupos y ambos subestilos: incluir todas las combinaciones coincidentes, mostrando el año y estilo en cada fila, también con nombres de fichero repetidos.
- [ ] Aplicar Technohouse o Tribal y combinar después con Vocal: primero aparece solo el estilo elegido; al combinar con el subestilo incompatible, aparece «No hay canciones que coincidan con los filtros».
- [ ] Cambiar selectores sin aplicar: no cambia el listado ni el resumen efectivo. «Volver a cargar» conserva la combinación aplicada; «Aplicar filtros» toma el borrador. Plegar el panel conserva resultados/resumen. «Limpiar filtros y volver a años» borra selecciones y recupera el explorador.
- [ ] Con filtros aplicados, detener solo la API y recargar: error visible y sin listado anterior. Reiniciar API y recargar: se recupera la misma combinación. Recargar la página completa vuelve a Años con filtros plegados.

### Validación y límites

- Validación global original del usuario: «Perfecto, haz el PR pero de momento no sigas.» Se conserva como aceptación de la funcionalidad F1.2 en PR #5; no sustituye la revisión del port sobre PR #6.
- Comprobaciones del agente del port: `dotnet build DjTracks.slnx` terminó con 0 errores y 0 advertencias. API aislada con dos años y carpetas sintéticas: opciones y explorador 200; búsqueda vacía 10 canciones; años 2025/2026 + Day/Night + ambos subestilos 8 canciones, incluyendo el alias; Tribal 2 y Tribal + Vocal 0; subestilo inválido 400 y año eliminado 404. Las filas conservan año/estilo y un MP3 inválido muestra el aviso esperado.
- Navegador del port con API/UI aisladas: panel plegado inicialmente, filtros visibles al abrir, aplicación de 2025/2026 + Day/Night + Instrumental/Vocal (8 filas), cambio de borrador seguido de recarga conserva los filtros aplicados, aplicar el borrador reduce a 4 filas y limpiar vuelve al explorador. Aplicar campos vacíos devuelve los 10 resultados.
- Los datos y ajustes sintéticos se crearon en una carpeta temporal; no se usó ni modificó la biblioteca o el JSON privado. No se generaron pruebas unitarias.
- Pendiente del usuario: revisar en Visual Studio 2026 la experiencia sobre la biblioteca real siguiendo la checklist anterior. La confirmación global original se conserva, pero no se presenta como validación visual del port.
- Los resultados consultan los ficheros bajo demanda, leen tags en todas las canciones coincidentes y no usan índice, caché ni paginación.
- No incluye reproducción F1.3, watcher, persistencia de filtros ni actualización automática. No genera pruebas unitarias nuevas ni comprueba NAS/UNC real.
- Estado del port: compilación y comprobaciones aisladas completadas por la sesión de origen; validación manual sobre la biblioteca real pendiente. Integración y merge autorizados por el usuario; no avanzar a F1.3.

## F1.2: entrega funcional original (histórico anterior al port)

Cambios: panel «Filtros» plegado inicialmente, con tres desplegables de
multiselección (años, estilos/grupos y subestilos). Sin selección se incluyen todos.
«Aplicar filtros» combina valores mediante OR en cada campo y AND entre campos y muestra todas las
canciones coincidentes, aunque pertenezcan a distintos años o carpetas.
Los resultados añaden año y estilo reales para distinguir ficheros homónimos.
«Limpiar filtros y volver a años» reinicia el formulario y recupera el explorador.

- Day/Night se separan de Instrumental/Vocal. Solo Instrumental o Vocal incluye
  ambos grupos; solo Day o Night incluye sus dos subestilos.
- `Night Intrumental` se considera Night + Instrumental sin renombrar carpetas.
  Las carpetas y grupos se comparan sin distinguir mayúsculas en la clasificación.
- Technohouse, Tribal y otras carpetas se conservan como grupos propios, sin
  subestilo. Combinarlos con Instrumental/Vocal devuelve cero resultados;
  no se ignora ni cambia silenciosamente ninguna selección.
- Los años y grupos disponibles proceden de las carpetas de la biblioteca
  completa, no se reducen al cambiar otro selector. Se refrescan al abrir el
  panel y al recargar/aplicar con él abierto.
- Cambiar un selector no cambia el listado hasta pulsar Aplicar.
  «Volver a cargar» mantiene los filtros ya aplicados, no aplica el borrador.
  El resumen indica los filtros efectivos incluso con el panel cerrado.
  «Años» sale de los resultados y recupera la navegación; «Limpiar» borra también
  el borrador. Recargar la página completa reinicia el estado.
- GET `/api/library/tracks/filter-options` devuelve años y grupos.
  GET `/api/library/tracks/search` admite `year`, `group`, `substyle`;
  cada parámetro puede repetirse (`year=2025&year=2026`); omitirlo significa todos.
  Cada valor se valida y las selecciones repetidas no duplican canciones.
  El endpoint original de exploración se conserva.
  Se comparte la lectura de MP3 y el tratamiento de errores, sin índice ni caché.

### Preparación

Visual Studio 2026 con .NET 10: abrir `DjTracks.slnx` en el checkout original,
perfil **DJ Tracks (Api + UI)**, F5. UI `http://localhost:5050/tracks`;
API `http://localhost:5247`. Se usan las rutas ya guardadas en Configuración,
sin alterar el JSON privado. Tracks debe ser accesible por el proceso API y
tener la estructura `Año/Estilo/*.mp3`; no hace falta BD.
Para comparar combinaciones, disponer de al menos dos años y estilos Day/Night
con Instrumental/Vocal, más Technohouse o Tribal si existen en la biblioteca.
No crear ni modificar ficheros originales para probar: usar copias si hace falta.
Para detener solo API, iniciar ambos proyectos por separado con perfil `http`.

### Checklist del usuario (nueva de F1.2)

- [ ] Abrir `/tracks`: «Filtros» está plegado y sigue funcionando Año → Estilo → canciones. Abrir el panel: aparecen años y estilos reales, con Day/Night separados del subestilo.
- [ ] Aplicar un año + Day + todos los subestilos: solo canciones Day de ese año. Cambiar a Vocal y aplicar: solo Day Vocal. Repetir con Night e Instrumental: incluir `Night Intrumental` si existe.
- [ ] Elegir todos los años + todos los estilos + Instrumental (y después Vocal): incluir Day y Night del subestilo, de todos los años. Comprobar año/estilo en las filas, también si se repite el nombre del fichero.
- [ ] Seleccionar Technohouse o Tribal con todos los subestilos: solo ese estilo. Combinarlo con Vocal o usar un año/estilo sin coincidencias: aparece «No hay canciones que coincidan con los filtros», sin resultados anteriores.
- [ ] Modificar selectores sin aplicar: no cambia el listado ni el resumen efectivo. «Volver a cargar» conserva la combinación aplicada; Aplicar usa la nueva. Plegar el panel conserva resultados y resumen. «Limpiar filtros y volver a años» borra las selecciones y recupera el explorador.
- [ ] Con filtros aplicados, detener solo API y recargar: error visible, sin listado anterior engañoso. Reiniciar y recargar: se recupera la misma combinación. Recargar la página completa vuelve a los años con filtros plegados. Configuración, paneles y barra provisional no cambian.

### Comprobaciones del agente

- `dotnet build DjTracks.slnx`: 0 errores y 0 advertencias.
- API/UI aisladas, sin usar ni modificar el JSON privado ni la biblioteca del usuario.
  MP3 sintéticos en dos años, año vacío, seis estilos convencionales, alias,
  carpeta no convencional con caracteres especiales, ficheros homónimos y un MP3 corrupto.
- 84 combinaciones de año, grupo y subestilo comparadas con el conjunto exacto
  esperado de año/estilo/fichero, incluidas combinaciones vacías, grupo en minúsculas,
  Instrumental independiente y alias. Orden de años descendente, TXT excluido,
  corrupto visible con aviso y respuestas sin rutas absolutas.
- Regresión del endpoint de exploración, opciones reales de carpetas, exclusión
  de junctions. Nuevos endpoints: 400 para rutas/traversal y subestilo inválido,
  404 para año inexistente, 409 sin ajustes, 500 con JSON corrupto y 503 con raíz inaccesible.
- Navegador interactivo con datos sintéticos: apertura y selección de desplegables,
  combinación año/Night/Instrumental con alias, Instrumental independiente de ambos
  años, cambio explícito al aplicar, recarga sin aplicar el borrador, resultados
  vacíos y limpieza al explorador. Captura visual del panel y resultados.
  Fallos de almacenamiento y API detenida visibles sin resultados anteriores;
  recarga completa vuelve a los años y pliega el panel.
  La aceptación con la biblioteca real corresponde al usuario.
- Servicios y datos sintéticos temporales retirados al acabar; iniciar los
  proyectos desde Visual Studio para validar. Sin cambios en el JSON privado.

### Límites

- Multiselección por campo, sin persistencia de filtros entre recargas completas.
  Los filtros usan nombres de carpetas, nunca tags.
- Sin reproductor F1.3, BD, watcher ni actualización automática. Consultar todos
  los años lee los tags de todos los MP3 coincidentes bajo demanda.
- Sin nuevas pruebas unitarias ni comprobación real de NAS/UNC.
- Las limitaciones de estructura, permisos y enlaces de F1.1 se mantienen.
  Un error de enumeración se comunica como error, no como listado parcial correcto.

### Revisión: multiselección (26/10/2026, validada globalmente)

Confirmación posterior: "Perfecto, haz el PR pero de momento no sigas."
El PR existente se mantiene abierto, sin merge ni comienzo de otra fase.
Las checklists conservan los pasos entregados, sin atribuir ejecución individual.

Petición: "Los filtros tienen que ser multiselección, es decir poder seleccionar
por ejemplo el año 2025 y 2026 a la vez". Sustituye la selección única de la
primera entrega en los tres campos; no amplía la fase a F1.3.
Los desplegables mantienen las opciones marcadas y permiten desmarcar valores
o vaciar el campo con su botón de limpieza. Un campo vacío significa todos.
Se mantienen Aplicar explícito, borrador separado y recarga de la combinación efectiva.

Comprobado por el agente: compilación con 0 errores/advertencias; 80 combinaciones
de selecciones múltiples comparadas con el conjunto exacto esperado, incluidos
años repetidos sin duplicados, grupos múltiples, ambos subestilos y vacíos.
Validación individual de valores inválidos, año inexistente y regresión del explorador.
Navegador interactivo: 2025 y 2026 + Day y Night + Instrumental y Vocal simultáneos,
desmarcar 2025, recargar sin aplicar el borrador, aplicar solo 2026, limpiar y aplicar
campos vacíos (todos). Datos sintéticos aislados; no se modificaron ajustes privados.

Requisitos de arranque: los mismos de F1.2 (Api + UI desde Visual Studio,
`http://localhost:5050/tracks`, API `http://localhost:5247`, biblioteca con dos años
y carpetas de estilos). No hace falta repetir toda F1.1. Repetir la checklist
F1.2 anterior usando la multiselección, y añadir:

- [ ] Marcar 2025 y 2026 a la vez, aplicar: aparecen canciones de ambos años y de ningún otro; el resumen muestra ambos.
- [ ] Marcar Day y Night junto con Instrumental: aparecen ambos grupos de los años elegidos, incluido el alias. Marcar también Vocal: aparecen ambos subestilos sin duplicados.
- [ ] Desmarcar un año sin aplicar y recargar: se conserva la combinación previa. Aplicar: desaparecen las canciones del año desmarcado.
- [ ] Vaciar un campo con su botón de limpieza y aplicar: ese campo deja de restringir. «Limpiar filtros y volver a años» vacía los tres; aplicar vacíos incluye toda la biblioteca.

## F1.1: explorador de Tracks (validada por el usuario)

Aceptación global el 26/10/2026: "Funciona todo. Continua".
La checklist siguiente conserva los pasos entregados; no consta un informe individual
por comprobación. F1.2 será la siguiente fase y requerirá su propia validación.

Cambios: GET `/api/library/tracks`, con parámetros opcionales `year` y `style`
para recorrer los tres niveles. Acceso a ficheros en Infrastructure y lectura
con TagLibSharp 2.3.0, sin escribir tags. Se listan MP3 (también `.MP3`) del estilo
seleccionado; las carpetas se muestran con sus nombres reales, incluido
`Night Intrumental`. Años en orden descendente; estilos y canciones por nombre.
La UI incluye navegación a niveles anteriores, recarga, estados vacíos y errores.
No hay filtros F1.2 ni reproducción F1.3.

### Preparación

Abrir `DjTracks.slnx` del checkout original en Visual Studio 2026 (.NET 10).
Seleccionar **DJ Tracks (Api + UI)** y F5: API `http://localhost:5247`,
UI `http://localhost:5050/tracks`. No hace falta BD.
En `/settings`, comprobar que Tracks apunta a una carpeta accesible por el
proceso de la API, organizada como `Año/Estilo/Artista - Título.mp3`.
Los ajustes locales de F0.2 se han trasladado al checkout original y están
ignorados por Git; no es necesario volver a introducirlos si siguen vigentes.
Para las pruebas opcionales de tags ausentes o corrupción, usar copias desechables,
nunca modificar la biblioteca original. Para detener solo API, iniciar ambos
proyectos por separado con sus perfiles `http`.

### Checklist del usuario

- [ ] Abrir `/settings`: siguen las cinco rutas guardadas, sus ayudas y los inputs de texto, sin Examinar. No guardar si las rutas ya son correctas.
- [ ] Abrir `/tracks`: aparecen los años de la carpeta Tracks. Abrir un año y un estilo: solo se muestran sus MP3, con nombre, título, artista, álbum y duración coincidentes con los ficheros. No se reproducen al pulsarlos.
- [ ] Volver mediante el año y «Años», elegir otro estilo y pulsar «Volver a cargar»: cada nivel muestra su contenido actual. Recargar la página completa vuelve al listado de años.
- [ ] Comprobar un año sin estilos y un estilo sin MP3: aparece el estado vacío correspondiente. Si existe `Night Intrumental`, debe poder abrirse igual que cualquier estilo.
- [ ] Con copias de prueba: un MP3 válido sin tags muestra «Sin datos» donde falten; un MP3 dañado sigue listado con aviso sin impedir ver las demás canciones. Los ficheros no MP3 no aparecen.
- [ ] Detener solo la API y pulsar «Volver a cargar»: aparece el aviso de conexión sin listado anterior engañoso. Reiniciar API y volver a cargar: se recupera el nivel seleccionado. Comprobar que los paneles laterales y el reproductor provisional siguen visibles.

### Comprobaciones del agente

- Compilación completa con `dotnet build DjTracks.slnx`: 0 errores y 0 advertencias.
- API y UI en puertos temporales y JSON aislado; los ajustes privados migrados no se usaron ni modificaron durante las pruebas.
- MP3 sintéticos locales: lectura de título, artista, álbum y duración; MP3 sin tags y MP3 corrupto con aviso. Extensión mayúscula incluida, TXT excluido, año/estilo vacíos y alias de carpeta navegables. Las altas se reflejan en la siguiente petición.
- HTTP 400 para rutas absolutas, traversal y estilo sin año; 404 para selecciones inexistentes; 409 sin configuración; 500 con JSON corrupto; 503 con raíz inexistente. Respuestas sin rutas absolutas del servidor.
- Enlaces/junctions internos excluidos y no navegables. OpenAPI contiene el nuevo endpoint.
- Navegador interactivo: recorrido año → estilo → canciones, DOM con tags y aviso; captura visual con los datos sintéticos. Error de almacenamiento visible; API detenida muestra aviso de conexión. La aceptación visual y los datos reales corresponden al usuario.
- Servicios y datos sintéticos temporales retirados al acabar; iniciar los proyectos desde Visual Studio para la validación del usuario.

### Límites

- Lectura bajo demanda, sin índice, caché, watcher, paginación, filtros ni reproducción. «Volver a cargar» vuelve a leer disco; no hay actualización automática.
- Solo la estructura de dos carpetas y los MP3 directamente dentro del estilo; no se recorren subcarpetas ni enlaces internos. No se restringen los nombres de año/estilo para no ocultar carpetas existentes.
- Si un fichero no puede leerse, se conserva su nombre con aviso y se registra una advertencia en API. Un error al enumerar carpetas impide dar por válido un listado parcial y se muestra como error.
- No se ha comprobado NAS/UNC real ni se han creado pruebas unitarias nuevas.
- La documentación de TagLibSharp no estaba disponible en context7 (solo ofrecía otro proyecto, TagLibSharp2); se consultó el README oficial de `mono/taglib-sharp`. MudBlazor 9.11.0 y ASP.NET Core se consultaron en context7.

## Migración y limpieza del 26/10/2026

- Trabajo de F1.1 en el checkout original, sin crear worktree.
- Se comprobó el JSON privado preservado de F0.2 y se copió a
  `src/DjTracks.Api/App_Data/settings.json` del checkout original: el destino
  no existía, no se sobrescribieron datos distintos y Git confirma que está ignorado.
  Los valores y las ubicaciones privadas no se versionan.
- La sesión principal archivó F0.2 mediante la app tras confirmar la copia.
  `git worktree list` confirma retirado su worktree; F1.1 continuó activa.
- La sesión F0.1 sigue activa en su worktree. No puede autoarchivarse ni esta
  sesión es su creadora: queda pendiente que el usuario la archive desde la app
  tras el traspaso. No se ha borrado por shell.
- El worktree detached `dgomezc-ubiquitous-bassoon` no aparece entre las
  sesiones descubiertas. Su propiedad y sus datos no están verificados;
  no se ha inspeccionado ni eliminado, conforme al límite de la coordinación.
- No se han borrado otros elementos por suposición. La limpieza anterior
  no se considera completada mientras persistan estos pendientes.

## F0.1: validación completada (histórico)

Cambios: MudBlazor con tema oscuro, navegación principal, páginas provisionales,
panel izquierdo de playlists y espacio fijo inferior para el futuro reproductor.
Además, `NuGet.Config` limita la restauración a nuget.org sin modificar los feeds
globales del equipo.

### Preparación

Abrir `DjTracks.slnx` en Visual Studio 2026 con .NET 10.
Seleccionar el perfil compartido `DJ Tracks (Api + UI)` y pulsar F5.
Se inician ambos proyectos con el destino `http`; la UI abre `http://localhost:5050`
y la API escucha en `http://localhost:5247`.
Si no aparece el perfil, recargar la solución y revisar **Configurar proyectos de inicio**.
No hacen falta archivos de música, base de datos ni API para estas páginas provisionales.

### Checklist del usuario

- [x] Restaurar los paquetes de la solución sin indicar una fuente manualmente: no debe consultarse el feed privado ni aparecer su error 401.
- [x] Abrir Inicio: debe aparecer el tema oscuro, el nombre DJ Tracks y el texto provisional del dashboard.
- [x] Navegar a Tracks, Sessions y Remember desde la barra superior: deben cambiar el título y el contenido central sin errores.
- [x] Pulsar el icono de configuración: debe abrir `/settings` y mostrar el texto provisional de Configuración.
- [x] Durante la navegación, comprobar que siguen visibles el panel izquierdo con las dos secciones de playlists vacías y la barra inferior del reproductor.
- [x] Recargar directamente `/tracks`, `/sessions`, `/remember` y `/settings`: cada URL debe abrir su página correspondiente.

### Nueva comprobación (no repetir las anteriores)

- [x] Seleccionar `DJ Tracks (Api + UI)` y pulsar F5: deben iniciarse ambos proyectos bajo el depurador y abrirse la UI en `http://localhost:5050`.
- [x] Abrir `http://localhost:5247/openapi/v1.json`: debe devolver el documento JSON de la API.
- [x] Detener la depuración en Visual Studio: deben detenerse ambos proyectos.

### Comprobaciones del agente y límites

- La UI compiló y las cinco rutas respondieron HTTP 200 en la entrega inicial.
- La restauración de los cuatro proyectos con la configuración local de NuGet se completó sin `--source`; la única fuente efectiva listada fue nuget.org.
- El usuario confirmó la checklist original y el nuevo perfil el 26/10/2026.
- En F0.1 las páginas eran provisionales: sin reproducción, biblioteca, edición de rutas ni playlists.
- En F0.1 el cliente HTTP de la API estaba registrado, pero las páginas aún no lo consumían.
- El perfil compartido de inicio múltiple está añadido y validado por el usuario desde Visual Studio.

## F0.2: qué validar

Cambios: formulario MudBlazor para Tracks, Sessions, Remember, Playlists y raíz M3U;
GET/PUT `/api/settings`; errores por campo y avisos visibles de conexión,
JSON inválido y permisos. Se comprueban rutas absolutas de carpetas existentes,
lectura en todas y escritura en playlists. Se recortan espacios exteriores.
No se crean carpetas de biblioteca; sí el directorio del JSON al guardar por primera vez.
Las futuras exportaciones M3U usarán rutas relativas a la raíz configurada.

### Preparación

Visual Studio 2026 y .NET 10: abrir `DjTracks.slnx`, seleccionar
**DJ Tracks (Api + UI)** y F5.
UI: `http://localhost:5050/settings`; API: `http://localhost:5247/api/settings`.
Preparar cinco carpetas existentes (pueden estar vacías), accesibles por el
usuario de la API; playlists requiere escritura. No hacen falta música ni BD.
Las rutas son del servidor de la API, no del equipo del navegador.
Para la prueba de caída, iniciar UI y API por separado con sus perfiles `http`,
para poder detener solo la API.

El JSON local se guarda por defecto en `src/DjTracks.Api/App_Data/settings.json`;
`App_Data` está ignorado por Git. No existe hasta el primer guardado correcto.
Sus propiedades son `tracks`, `sessions`, `remember`, `playlists` y `m3uRoot`.
No editar `appsettings.json` para guardar rutas privadas.
Para cambiar la ubicación, usar `Settings:FilePath` mediante user-secrets o
`Settings__FilePath` en el entorno de la API (las ubicaciones relativas se
resuelven respecto a su content root). La identidad de la API necesita
lectura y permisos de creación/renombrado/borrado en el directorio del JSON.
Si la ubicación personalizada está dentro del repositorio pero fuera de
`App_Data`, hay que excluirla localmente de Git antes de usarla.
Para pruebas de corrupción o permisos, hacer primero una copia del JSON y
restaurarla al terminar; no usar datos irreemplazables.

### Checklist del usuario (confirmada el 26/10/2026)

- [x] Abrir Configuración: aparecen las cinco rutas y los paneles existentes; en la primera ejecución los campos están vacíos y no se crea JSON hasta guardar.
- [x] Guardar cinco carpetas válidas: aparece «Rutas validadas y guardadas en el servidor». Recargar, navegar fuera y volver, y reiniciar Api + UI: se conservan las cinco rutas.
- [x] Probar un campo vacío, una ruta relativa, una inexistente y una ruta a un fichero: aparece el error bajo el campo; no se modifica el JSON. «Volver a cargar» recupera lo guardado.
- [x] Editar tras guardar: desaparece el aviso de éxito. «Volver a cargar» descarta los cambios; durante las operaciones los controles quedan bloqueados.
- [x] Detener solo la API y pulsar «Volver a cargar»: aparece el aviso de conexión y se bloquea guardar. Reiniciar la API y volver a cargar: desaparece el error y regresan las rutas.
- [x] Hacer copia del JSON; dejar temporalmente JSON mal formado y volver a cargar: aparece el aviso de JSON inválido, guardar queda bloqueado y el fichero no se sobrescribe. Restaurar la copia y volver a cargar: se recupera el formulario.
- [x] Con copia del JSON, marcarlo de solo lectura e intentar guardar otra carpeta válida: aparece error de almacenamiento, sin éxito ni cambio del fichero. Quitar solo lectura y volver a cargar: se recuperan las rutas originales.
- Condicional NAS/UNC: incluida en la aceptación global del usuario cuando aplique; no hay detalle de ejecución sobre una ruta de red concreta. El agente no ha comprobado NAS/UNC real.

### Comprobaciones reales del agente

- `dotnet build DjTracks.slnx`: 0 errores y 0 advertencias.
- API y UI iniciadas con puertos y almacenamiento temporales aislados de los datos del usuario.
- GET inicial sin fichero: rutas vacías; no crea JSON.
- PUT con rutas vacías, relativas, inexistentes y ficheros: 400 con errores por campo, sin guardar.
- Guardado y recorte de espacios exteriores; GET conserva valores después de reiniciar la API.
- Veinte PUT concurrentes correctos: JSON íntegro y sin temporales restantes. Se corrigió un fallo reproducido de `File.Replace` en Windows usando renombrado con sobrescritura en el mismo directorio.
- ACL temporal denegando lectura en tracks y creación de ficheros en playlists: errores por campo. Permisos restaurados y guardado correcto.
- JSON de solo lectura: 500 y fichero anterior intacto.
- JSON mal formado, incompleto, `null` y con esquema inválido: GET/PUT devuelven 500 sin sobrescribir. Petición JSON mal formada: 400 sin cambios.
- Navegador interactivo: guardado con éxito, validación de ruta relativa, error JSON con campos/guardar bloqueados, API detenida y recuperación con los cinco valores al reiniciarla.
- La captura visual del navegador agotó el tiempo de espera. Las interacciones y el DOM sí se comprobaron; no se equiparan a la validación visual del usuario.

### Límites y continuidad

- El usuario confirmó globalmente F0.2 y sus revisiones con "Todo Ok" el 26/10/2026 y autorizó el merge. No se dispone de un informe individual de cada prueba; esta aceptación no amplía las comprobaciones realizadas por el agente. F0.1 conserva su validación previa.
- Sin pruebas unitarias nuevas ni validación real de NAS/UNC.
- Un servidor de API: acceso al JSON serializado dentro del proceso; el último guardado correcto prevalece. No hay coordinación entre varias instancias ni detección de cambios de otros formularios.
- JSON escrito mediante temporal en el mismo directorio, flush a disco y renombrado; los errores se registran en el servidor y se notifican en la UI. Un JSON corrupto no se sobrescribe: hay que corregirlo o restaurarlo y volver a cargar.
- Las rutas guardadas se pueden cargar aunque sus carpetas hayan desaparecido, para poder corregirlas; se revalidan al guardar.
- No se impone todavía relación de contención entre las carpetas y la raíz M3U.
- Sin explorador, reproducción, exportación M3U, edición de playlists, BD ni Docker en esta fase.
- Servicios de comprobación y datos temporales retirados al acabar; el usuario debe iniciar sus proyectos desde Visual Studio.
- Las revisiones posteriores a la entrega y sus comprobaciones están registradas abajo; quedaron incluidas en la confirmación global del usuario.

## Revisión: restaurar campos de texto (26/10/2026)

Petición del usuario: "No me gusta lo que has hecho con el botón examinar,
revierte los cambios y deja el input de texto plano anterior".
Se revirtieron exclusivamente los tres commits del selector. En esa revisión, el código de `src`
quedó igual a la entrega inicial de F0.2 (`2ff8296`); no se modificaron los ajustes
JSON locales ni se pierde la validación o persistencia anterior.
Las checklists del selector quedan anuladas; la checklist inicial de F0.2 fue confirmada posteriormente.

Preparación: Visual Studio 2026 con .NET 10, abrir `DjTracks.slnx`, perfil
**DJ Tracks (Api + UI)**, F5; UI `http://localhost:5050/settings`,
API `http://localhost:5247/api/settings`. Usar cinco carpetas existentes y
accesibles por la API, con escritura en playlists; no hace falta música ni BD.

Comprobado por el agente: coincidencia exacta del código con la entrega anterior
al selector y compilación completa sin errores ni advertencias.
La comprobación visual de esta reversión corresponde al usuario.

### Comprobaciones que repetir

- [x] Abrir Configuración: solo aparecen los cinco campos de texto y los botones Guardar rutas y Volver a cargar, sin Examinar ni diálogo.
- [x] Escribir rutas válidas, guardar y recargar: aparece el mensaje de éxito y se conservan las rutas.
- [x] Escribir una ruta inválida y guardar: error bajo el campo sin modificar el JSON. Volver a cargar recupera las rutas guardadas.

No hay funciones nuevas. Revisión incluida en la aceptación y autorización de merge posterior.

## Revisión: descripciones de las rutas (26/10/2026)

A petición del usuario se añaden textos de ayuda bajo Tracks (canciones por año
y estilo), Sessions (audio y tracklist por año), Remember (Cortas y Largas)
y Playlists (archivos JSON, requiere escritura), igual que el texto existente
de raíz M3U (rutas relativas para futuras exportaciones). Se conservan los
campos de texto sin selector, sus valores y el comportamiento de guardado.

Preparación: abrir `DjTracks.slnx` en Visual Studio 2026 con .NET 10,
perfil **DJ Tracks (Api + UI)** y F5; `http://localhost:5050/settings`
(API `http://localhost:5247`). No hacen falta música ni BD para revisar los textos.

- [x] Nueva: abrir Configuración y comprobar una descripción breve del uso bajo cada uno de los cinco campos, sin botones Examinar.
- [x] Repetir: escribir una ruta inválida y guardar; debe aparecer su error bajo el campo. Corregir y guardar rutas válidas: se conservan al recargar. Para esto se necesitan cinco carpetas existentes, con escritura en playlists.

Comprobación del agente: compilación completa sin errores ni advertencias;
reutilización del mismo `HelperText` que ya utilizaba raíz M3U.
Context7 no expone herramientas en esta sesión. Revisión incluida en la aceptación del usuario.
No cambia la API ni el JSON. Merge autorizado el 26/10/2026.

## Formato para futuras entregas

Registrar la fase y PR, el estado de validación, los cambios y las comprobaciones
que deben repetirse. Para cada comprobación indicar una acción y su resultado
esperado, junto con los requisitos de arranque y los límites conocidos.
Mantener las confirmaciones o incidencias del usuario para que otra sesión no
confunda implementación, validación y autorización de merge.
