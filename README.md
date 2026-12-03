# Avril y Matías descubren el mundo — app de escucha

App web (PWA) para escuchar en familia los capítulos del pódcast. Se instala en el teléfono como
una app y permite guardar capítulos para escucharlos sin internet.

El proyecto de producción (guiones, voces, mezcla) vive en el repositorio privado
`podcast-educativo`; aquí solo están la página y los MP3 terminados.

## Publicar con GitHub Pages (una sola vez)

1. **Settings → General → Danger Zone → Change visibility → Public.** Con GitHub Pro (o Team)
   se puede dejar privado: Pages publica igual el sitio.
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.**
3. En uno o dos minutos queda en `https://mentorjotacoo-crypto.github.io/avril-matias-app/`.

Cualquiera que tenga ese enlace puede abrir la app y oír los capítulos.

## Instalar en el teléfono

- **iPhone (Safari):** abrir el enlace → Compartir → «Agregar a pantalla de inicio».
- **Android (Chrome):** abrir el enlace → menú ⋮ → «Instalar app» o «Agregar a pantalla principal».

## Agregar un capítulo

1. Copiar el MP3 a `audio/NNN.mp3`.
2. En `index.html`, añadir una línea a `EPISODES` (número, título, segundos, escena, descripción,
   palabras de búsqueda) y quitarlo de `SOON`.
3. En `sw.js`, subir `SHELL` a la siguiente versión (`ayM-shell-v2`, `v3`…) para que los teléfonos
   reciban la página nueva.
4. Commit y push a `main`.
