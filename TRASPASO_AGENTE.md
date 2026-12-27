# RepUp: traspaso para continuar el desarrollo

Documento para el agente que siga con el proyecto. Estado a **27 de diciembre de 2026**. Sustituye al traspaso anterior, que describía una versión que ya no existe.

> Este repositorio es **público**. No añadas aquí nombres, correos, datos de entrenamiento, contraseñas ni claves.

## 1. Resumen

RepUp es una aplicación web personal para registrar entrenamientos, pensada para usarse **en el iPhone mientras se entrena**. Es una PWA: se abre en Safari, se añade a la pantalla de inicio y funciona sin conexión.

| | |
|---|---|
| App publicada | https://marssanchez.github.io/RepUp/ |
| Repositorio | https://github.com/marssanchez/RepUp |
| Publicación | GitHub Pages, rama `main`, carpeta raíz |
| Tecnología | HTML, CSS y JavaScript sin dependencias ni compilación |
| Datos | Solo en el dispositivo (`localStorage`) |
| Estado | Primera versión publicada. **Pendiente de probar en un iPhone real** |

## 2. Cómo trabajar con la usuaria

- Escribe en español de España, con tono directo y cercano. No programa ni quiere tener que hacerlo.
- Prefiere **un solo paso cada vez**, con instrucciones concretas para el iPhone, y suele responder con capturas.
- El proceso es iterativo: usa la app entrenando, comenta qué cambiar y el agente la actualiza.
- No des por hecho nada sin comprobarlo: ni que un archivo se subió ni que la página se actualizó.
- No le pidas contraseñas ni claves. Si hay que iniciar sesión, lo hace ella.
- La app es personal: **no debe depender de cuentas o servicios de empresa**, tampoco para enviarle archivos o enlaces.

## 3. Decisiones confirmadas por la usuaria

1. **Rutinas flexibles:** plantillas guardadas, con cambios puntuales en una sesión que no alteran la plantilla salvo que ella quiera.
2. **Rutinas sin día fijo:** elige cuál hacer cada día.
3. **Biblioteca:** ejercicios predefinidos con vídeo o imagen, búsqueda por nombre, músculo y material, favoritos y ejercicios propios.
4. **Ficha de ejercicio:** al tocarlo se ven último peso, series, repeticiones, RPE, notas e historial.
5. **Historial:** gráfica de evolución, lista detallada de sesiones y mejores marcas.
6. **Precarga:** peso y repeticiones vienen rellenados con los de la última vez, sin perder la columna «Anterior».
7. **Esfuerzo en RPE**, no RIR, y por serie.
8. **Todo el entreno en una pantalla desplazable**, con columnas serie, anterior, kg, reps, RPE y ✓.
9. **Descanso automático de 2:00** al marcar ✓, con −15 s, +15 s, pausa y saltar.
10. **Uso sin conexión y, más adelante, sincronización en la nube.** Quiere iniciar sesión con Google. Se propuso Supabase; no está implementado.
11. **Modo oscuro por defecto** y modo claro disponible.
12. **Nombre:** RepUp.
13. **Conservar siempre los datos** al actualizar la app.

## 4. Qué hace la versión actual

- **Inicio:** semana con los días entrenados, rutinas, entreno libre y acceso al entreno en curso.
- **Entreno:** anterior por serie, precarga, RPE de 5 a 10, añadir y eliminar series, añadir, quitar y reordenar ejercicios, nota y descanso por ejercicio, progreso y duración.
- **Guardado continuo:** cada cambio se guarda al momento. Si se cierra la app, el entreno y el descanso siguen donde estaban.
- **Finalizar:** solo se guardan las series con ✓. Si la sesión cambió respecto a la rutina, ofrece actualizarla.
- **Rutinas:** crear, editar, duplicar, ordenar y eliminar; series y descanso por ejercicio.
- **Biblioteca:** 46 ejercicios con indicaciones técnicas, filtros, favoritos y ejercicios propios medidos en repeticiones o segundos.
- **Ficha:** última vez, peso máximo, más repeticiones, 1RM estimado (Epley, solo con series de 12 repeticiones o menos) y gráfica de peso, repeticiones o volumen.
- **Historial:** entrenos por mes, con detalle, corrección y eliminación.
- **Ajustes:** modo claro u oscuro, guardar una copia de los datos (JSON) y recuperarla.

Las dos rutinas que aparecen al empezar son **ejemplos**, no un plan aprobado por la usuaria. No llevan pesos inventados.

## 5. Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Toda la app: estilos, biblioteca de ejercicios, datos, pantallas y acciones |
| `sw.js` | Uso sin conexión y actualizaciones |
| `manifest.webmanifest` | Nombre, colores e iconos para instalarla |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | Iconos |
| `README.md` | Presentación e instalación |
| `TRASPASO_AGENTE.md` | Este documento |

### Cómo está organizado `index.html`

- `LIB`: biblioteca, una línea por ejercicio: `id|nombre|grupo|material|indicaciones|unidad`. La unidad se omite si son repeticiones; `s` significa segundos.
- `S`: todos los datos guardados. `load()` los lee, `valid()` los comprueba y `save()` los guarda.
- `ui`: estado de pantalla que no se guarda, como la pestaña, la búsqueda o la rutina en edición.
- `render()`: dibuja la pantalla actual con `vHome`, `vSession`, `vLibrary`, `vHistory` o `vRoutine`.
- `A`: acciones. Un botón con `data-a="nombre"` ejecuta `A.nombre`; hay un único detector de clics para todo el documento.
- `sheet()` y `choose()`: paneles inferiores y confirmaciones, basados en `<dialog>`.
- `histOf(id)`: historial de un ejercicio. De aquí salen «Anterior», la precarga, la ficha y la gráfica.
- `startRest()`, `drawTimer()` y `tick()`: descanso. Se guarda la hora de fin, así que no se desajusta si la app pasa a segundo plano.

Todo texto escrito por la usuaria pasa por `esc()` antes de mostrarse. Mantén esa norma en cualquier pantalla nueva.

## 6. Formato de los datos

Clave `repup` de `localStorage`, versión `v: 1`:

```js
{
  v: 1,
  theme: 'dark' | 'light',
  favs: [idEjercicio],
  custom: [{ id, name, group, gear, unit, cue, hidden? }],   // ejercicios propios
  routines: [{ id, name, items: [{ ex, sets, rest }] }],      // sets = número de series; rest en segundos
  sessions: [{ id, routine, name, start, end,                 // fechas en milisegundos
    items: [{ ex, rest, note, sets: [{ kg, reps, rpe, done }] }] }],
  active: null | sesión,   // entreno en curso; lleva editing: true si corrige uno guardado
  timer: null | { total, end, left } | { over }               // descanso, en milisegundos
}
```

- `kg`, `reps` y `rpe` son números o `null`. En ejercicios por tiempo, `reps` son segundos.
- `ex` es el `id` del ejercicio. **No cambies ni reutilices los `id` de `LIB`**: se perdería la relación con el historial.
- Un ejercicio propio eliminado se marca con `hidden` para conservar su nombre en el historial.

### Reglas para no perder entrenos

1. No cambies la clave `repup` ni la dirección de la app. Los datos están ligados al dominio `marssanchez.github.io`; en otra dirección aparecería vacía. Para mudarla hay que guardar una copia en Ajustes y recuperarla en la nueva.
2. Los campos nuevos opcionales pueden añadirse sin subir la versión, siempre que el código acepte que falten.
3. Si cambias el formato, sube `v` y convierte los datos antiguos **antes** de llamar a `valid()`, tanto en `load()` como al recuperar una copia. `valid()` solo acepta `v === 1`: si subes la versión sin convertir, la app aparta los datos y empieza vacía.
4. Si los datos guardados no son legibles, `load()` los deja en una clave `repup_copia_<fecha>`. No la borres sin revisarla.
5. Antes de un cambio de formato, pide a la usuaria que guarde una copia desde Ajustes.

## 7. Probar y publicar

**En local:** sirve la carpeta con cualquier servidor estático, por ejemplo `python -m http.server`, y abre `http://localhost:8000`. Con doble clic en el archivo no funciona el modo sin conexión.

**Publicar:** cualquier commit en `main` se publica solo, normalmente en uno o dos minutos. También puede hacerse desde la web de GitHub.

**Comprobar:** abre la dirección pública y confirma que se ve el cambio. Con conexión, la app busca siempre la última versión; si la red tarda más de 2,5 segundos muestra la guardada y la nueva aparece la siguiente vez.

Si añades archivos que deban estar disponibles sin conexión, inclúyelos en `FILES` dentro de `sw.js` y sube el número de `CACHE`. Ahí no se guardan entrenos.

## 8. Qué está probado

Probado en un ordenador, con pantalla de 375 × 812:

- Entreno completo, precarga, columna «Anterior», decimales con coma y aviso si faltan repeticiones.
- Descanso: inicio automático, ±15 s, pausa y final.
- Entreno y descanso conservados al recargar.
- Edición de rutinas, búsqueda, gráfica, corrección de un entreno y modo claro.
- Dirección pública en Edge, con conexión y sin ella.

**Sin probar:**

- iPhone real: instalación, teclado, sonido, pantalla encendida y márgenes de la pantalla.
- Guardar y recuperar una copia de principio a fin. Solo se ha probado la comprobación del contenido.
- No hay pruebas automáticas.

## 9. Limitaciones conocidas

- **Safari y el icono guardan los datos por separado.** Hay que usar la app siempre desde el icono.
- **Sin nube:** si se borra la app o se cambia de móvil sin copia, se pierden los entrenos.
- **El descanso no avisa con el iPhone bloqueado o la app en segundo plano.** La app intenta mantener la pantalla encendida durante el entreno. Avisar con el móvil bloqueado exigiría notificaciones enviadas desde un servidor.
- **Vídeos:** solo hay un botón que busca la técnica en YouTube. No hay vídeos ni imágenes propios.

## 10. Próximos pasos

1. Que la usuaria la instale en el iPhone, haga un entreno real y comente qué cambiaría.
2. Corregir lo que aparezca en esa prueba, incluida una copia de seguridad guardada y recuperada desde el iPhone.
3. Sustituir las rutinas de ejemplo por las suyas, que puede crear ella en la app.
4. Añadir vídeos o imágenes por ejercicio, con contenido que se pueda usar legalmente.
5. Cuenta de Google y sincronización. Antes de empezar, acordar con ella el servicio y tener en cuenta:
   - La app debe seguir funcionando sin conexión y subir los cambios después.
   - Hay que conservar los entrenos que ya estén en el dispositivo.
   - Cada persona solo debe poder leer sus datos. En Supabase, eso exige activar Row Level Security en todas las tablas.
   - En el código público solo puede ir la clave pública de Supabase, nunca la `service_role` ni otros secretos.
   - El inicio de sesión con Google hay que probarlo desde el icono del iPhone, no solo en Safari.

Cuando cambies algo importante, actualiza este documento en el mismo commit.
