# 🌸 BUDIA MYSTERY

Juego multijugador online de deducción social (estilo Among Us) con estética cozy tipo Animal Crossing. 4–15 jugadores, salas privadas por código, tiempo real con **Socket.io**.

## Arquitectura
```
client/   Frontend estático (HTML + CSS + JS, Canvas 2D). Va a GitHub Pages.
  js/map.js     Mapa compartido (casa, paredes, muebles, escaleras, tareas). Lo usan cliente Y servidor.
  js/art.js     Personajes, mapa y pétalos dibujados por código (sin imágenes externas).
  js/main.js    UI, red, minijuegos, reuniones, audio, i18n (ES/EN).
  js/config.js  URL del backend  <- aquí pones la URL de Render.
server/server.js  Backend Node + Express + Socket.io. Autoridad de todo el juego.
```
**Seguridad (servidor autoritativo):** el cliente solo envía intenciones (vector de movimiento, usar, eliminar, votar). El servidor mueve a los jugadores, valida colisiones, distancias, cooldowns, un voto por jugador y tareas (abiertas ≥1,5 s, cerca y propias). Tu rol solo se envía a ti; los demás roles se revelan al terminar. Los vivos no reciben la posición de los muertos.

## Probar en local
```bash
npm install
npm start      # http://localhost:3000 (sirve también el cliente)
```
Abre 4 pestañas (o móviles por IP local). Pestaña 1: JUGAR → nombre → *Crear sala*. Resto: nombre + código → *Entrar*. El anfitrión pulsa *Iniciar partida* (mín. 4).

## Backend en Render (gratis)
1. Sube el repo a GitHub. 2. Render → **New → Web Service** (o Blueprint con `render.yaml`).
3. Build `npm install`, Start `npm start`, plan Free.
4. Variable `ALLOWED_ORIGINS` = `https://TU_USUARIO.github.io` (ver `.env.example`).
5. Copia la URL `https://xxxx.onrender.com`.
> El plan gratuito se duerme tras ~15 min: la primera conexión tarda ~30 s. No hace falta Firebase.

## Frontend en GitHub Pages
1. Edita `client/js/config.js`: `window.SERVER_URL = 'https://xxxx.onrender.com';`
2. Commit y push a `main`. 3. **Settings → Pages → Source: GitHub Actions** (usa `.github/workflows/pages.yml`).
4. URL: `https://TU_USUARIO.github.io/NOMBRE_REPO/`. *Copiar invitación* genera un enlace `?sala=CODIGO`.

## Cómo probar una partida
Crea sala, une a 3+ jugadores, inicia. Tripulantes: ✦ dorados = tareas (té, casa, flores, ofrenda, farolillos, zen). Impostor: ELIMINAR cerca de alguien; REPORTAR convoca reunión; la campana roja del puente = reunión de emergencia (1 por jugador). Sabotajes: apagón (se arregla en ⚡ del dojo), bloqueo del acceso norte 20 s, distracción. Con ≥7 jugadores se pueden poner 2 impostores y con ≥11, 3. Reconexión: recarga la pestaña (60 s de margen).

Controles: WASD/flechas · E usar · Q eliminar · R reportar · móvil: joystick + botones.

## Limitaciones
- Gráficos y música ambiental generados por código (WebAudio); sin archivos externos.
- No pude leer el repo SUSPECT (GitHub limitó las peticiones): arquitectura propia.
- Probado: protocolo de servidor con 5 clientes simulados (salas, roles privados, colisiones, validaciones, votación, reconexión). La parte visual no se ha probado en navegador real.
