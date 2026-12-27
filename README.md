# RepUp

Aplicación web personal para registrar entrenamientos: rutinas, series, pesos, repeticiones, RPE y descansos.
Es una página HTML sin dependencias que se instala en el iPhone como una app y funciona sin conexión.

## Instalar en el iPhone

1. Abre la dirección de la app en Safari.
2. Pulsa Compartir y después «Añadir a pantalla de inicio».
3. Usa siempre la app desde ese icono: Safari y el icono guardan los datos por separado.

## Datos

Los entrenos se guardan solo en el dispositivo (`localStorage`, clave `repup`). No se envían a ningún sitio ni están en este repositorio.
Desde Ajustes se puede guardar una copia y recuperarla.

## Archivos

- `index.html`: toda la app.
- `sw.js`: uso sin conexión y actualizaciones.
- `manifest.webmanifest` e `icon-*.png`: instalación e iconos.

Si cambia el formato de los datos, hay que subir `v` y convertir los datos antiguos en `load()` para no perder el historial.