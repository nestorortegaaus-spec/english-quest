# English Quest — Guía de estilo (dirección de arte)

Decisión del dueño (9/12/2026): todo el arte se rehace con IA (ChatGPT), sin pagar ilustradores ni diseñadores.
Claude hace de director de arte. Objetivo: que la app **no se note hecha con IA** → un solo estilo de punta a punta.

## El estilo único: "3D cartoon brillante"

La referencia es lo mejor logrado que ya existe:
- la mascota zorrito (`img/guide/fox_*.webp`),
- los íconos 3D (`img/ui/ic_cal.webp`, `ic_house.webp`, `ic_pad.webp`, `ic_rev.webp`),
- los jefes y legendarios de la Arena (`img/cb/boss/`, `img/cb/f/`).

Reglas:
1. **Volumen 3D suave**, tipo juguete de vinilo / película animada. Sin contorno negro grueso, sin look de sticker ni borde blanco troquelado.
2. **Luz suave de frente-arriba**, sombras suaves. **Sin bruma dorada**, sin destellos por todos lados, sin tono amarillento general.
3. **Saturación media-alta pero limpia**: colores primarios amigables, blancos que sean blancos.
4. **Formas redondeadas y simples**, pocos detalles chiquitos. Zonas de descanso visual.
5. **Personajes**: cabeza grande, ojos grandes brillantes, expresión amable. Siempre iguales entre dibujos (mismo color, mismas marcas).
6. **Nunca texto dentro de las imágenes** (los textos van en la app, con la tipografía de la app). Nada de letras inventadas.
7. **Íconos**: objeto 3D único, de frente o 3/4, centrado, sobre blanco, sin sombra de piso, estilo de `ic_house.webp`.
8. **Fondos**: misma luz y paleta que los personajes; centro despejado donde va contenido; decorado en los bordes. Evitar la composición idéntica (cambiar perspectiva, altura del horizonte).

Prohibido: estilo chibi plano, acuarela, pixel art, anime, fotorrealismo, emojis del sistema como íconos de la interfaz.

## Texto base para los prompts

Agregar siempre al final de cada prompt de ChatGPT:

> Style: the same glossy 3D cartoon style as the fox mascot and the app icons we already made (soft vinyl-toy look, soft front lighting, clean bright colors, rounded simple shapes). No golden haze, no sparkles everywhere, no yellow tint, no black outlines, no sticker border, no text or letters.

## Prioridades (lo que un padre ve en los primeros 10 segundos)

1. **Portada / pantalla de inicio** (`img/cover.jpg`): hoy es chibi plano tipo sticker → rehacer con la mascota y amigos en 3D, sin texto (el título va en HTML).
2. **Íconos de monedas** (⭐ estrellas, 💎 gemas, 🔮 cristales, 🔥 racha): aparecen en todas las pantallas → íconos 3D propios.
3. **Íconos de la pantalla principal y la barra de abajo** (🌱 nivel, 🏆 trofeos, 🎓 certificados, 🎙️ voz, 🏠, 🎮 Juegos, 🏝️ Mi Isla, 🏪 Tienda, 📒 Colección…).
4. **Íconos de las paradas del camino** (tipos de lección: 👂 Escuchá, 🧩 Frases, 💬 Pregunta y respuesta, etc.).
5. **Pantallas de premio** (cofre 🎁, medalla 🏅, trofeo).
6. Fondos con bruma dorada muy marcada → retocar color o rehacer.
7. El resto (álbum de figuritas, juegos) se va unificando cuando se toquen.

Método: pedir **hojas** de varios íconos en grilla (una sola imagen), cortarlas y reemplazar los emojis por `<img>`.

## Registro de lo hecho

- (vacío — se completa a medida que se rehace cada pieza)
