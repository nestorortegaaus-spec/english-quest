# English Quest — Guía de estilo (dirección de arte)

Decisión del dueño (9/12/2026): todo el arte se rehace con IA (ChatGPT), sin pagar ilustradores ni diseñadores.
Claude hace de director de arte. Objetivo: que la app **no se note hecha con IA** → un solo estilo de punta a punta.

## Identidad: un protagonista y una pandilla fija

Pedido del dueño (9/12): hoy no hay identidad (dos chicos en la portada, después muchas mascotas distintas).
Concepto:

- **Zorrito es la cara de la app** (zorro naranja con pañuelo violeta). Es el guía y el amigo: aparece en la portada,
  el logo, los consejos, los premios y los juegos. Siempre el mismo diseño (`img/guide/fox_*.webp`).
- **El jugador es el chico/la chica, y no se dibuja.** Nada de personas en las ilustraciones: "vos y Zorrito exploran
  los mundos del inglés". (Además cumple la regla de no mostrar a la nena.)
- **La Pandilla**: un elenco fijo de amigos de Zorrito, con el diseño de la Arena (`img/cb/f/`): pingüino azul,
  conejita rosa, panda, búho, león, tortuga, nutria (y el dragoncito). Son los mismos en la portada, la Arena,
  las carreras y los juegos.
- **Mascotas para cuidar** = bebés. Si una especie ya está en la Pandilla, el bebé tiene que verse como la versión
  bebé de ese mismo personaje (mismos colores y marcas). Pingüino ✅ (v451), conejita ✅ (v452), panda ✅ (v453), búho ✅ (v454).
- **Criaturas, jefes y legendarios** = los "otros habitantes" de los mundos (rivales). Mismo estilo, nunca personas.

Historia en una línea: *"Zorrito y su pandilla recorren mundos mágicos aprendiendo inglés, y vos sos parte del equipo."* — ✅ aprobado por el dueño (9/12).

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

1. **Portada / pantalla de inicio** (`img/cover.jpg`): hoy son dos chicos chibi tipo sticker → rehacer con Zorrito protagonista y la Pandilla detrás, en 3D, sin texto (el título va en HTML).
2. **Íconos de monedas** (⭐ estrellas, 💎 gemas, 🔮 cristales, 🔥 racha): aparecen en todas las pantallas → íconos 3D propios.
3. **Íconos de la pantalla principal y la barra de abajo** (🌱 nivel, 🏆 trofeos, 🎓 certificados, 🎙️ voz, 🏠, 🎮 Juegos, 🏝️ Mi Isla, 🏪 Tienda, 📒 Colección…).
4. **Íconos de las paradas del camino** (tipos de lección: 👂 Escuchá, 🧩 Frases, 💬 Pregunta y respuesta, etc.).
5. **Pantallas de premio** (cofre 🎁, medalla 🏅, trofeo).
6. Fondos con bruma dorada muy marcada → retocar color o rehacer.
7. El resto (álbum de figuritas, juegos) se va unificando cuando se toquen.

Método: pedir **hojas** de varios íconos en grilla (una sola imagen), cortarlas y reemplazar los emojis por `<img>`.

## Registro de lo hecho

- ✅ v445 (9/12): portada nueva `img/cover_zorrito.jpg` (Zorrito al frente + pingüino, conejita, búho y panda con sus diseños de la Arena; sin texto). El título "English Quest" va en HTML (`.cover-t`, letra de la app con borde azul). Subtítulo: "¡Viajá con Zorrito y su pandilla por mundos mágicos aprendiendo inglés!". Se borró la portada vieja de los dos chicos (`img/cover.jpg`).
- ✅ v446 (9/12): 16 íconos 3D propios en `img/ic/` (star, gem, crystal, fire, trophy, cap, mic, sprout, island, shop, album, chest, medal, gift, rocket, heart). `icons.js` reemplaza SOLO en pantalla los emojis ⭐💎🔮🔥🏆🎓🎙🌱🏝🏪📒🎁🏅🚀❤ (y 🎮🏠📅 con los íconos de img/ui) por `<img class="eqi">`, en toda la app, sin tocar el código de cada pantalla. Para excluir un elemento: clase `no-ic`. Pendientes: íconos de las paradas del camino, 🧠, 🛡️, 🪙, íconos de mundo (🦕…).
- ✅ v447 (9/12): 16 íconos más (ear, puzzle, bubble, monster, magnifier, backpack, paw, balloon, bingo, bricks, chat, abacus, pencil, notebook, brain, clock) para 👂🧩💬👾🕵🎒🐾🎈🎱🧱🗣🔢✏✍🧠🕐: paradas del camino y juegos. Falta hoja 3: ↔️🎨🎵❓📸🔠🙋🗂️🔤✅🔡🛡️🪙🎉👑🎯.
- ✅ v448 (9/12): hoja 3, 16 íconos (opp, paint, notes, question, camera, search, hand, folders, abc, checkx, blockpiece, shield, coin, party, crown, target) para ↔🎨🎵❓📸🔠🙋🗂🔤✅🔡🛡🪙🎉👑🎯. Quedan con emoji: íconos de mundo (🦕…) y otros sueltos.
- ✅ v449 (9/12): pantallas de premio con ilustración héroe (`img/rw/`: chest, stars, trophy, book, flame, map, heart, medal, 360px). `icons.js` cambia el emoji de `.chest` / `.hb-medal` por la ilustración grande con animación de entrada (🌟🔥🎁📖🏆💛💪🥇🥈🥉🎓🏅🗺💎). Mundo nuevo usa el mapa.
- ✅ v450 (9/12): corrección de color (balance de blancos parcial + quitar velo/bruma + contraste) en 8 fondos con bruma dorada: adventure, desert, savanna, garden, toys, circus, pirate, library. Otoño queda cálido a propósito. Script: gray-world 30% + estirar niveles 60% + gamma 1.1.
- ✅ v451 (9/12): pingüino mascota rehecho como bebé del pingüino de la Pandilla (azul, gorro de aviador con antiparras, bufanda celeste). 12 poses (3 etapas x idle/happy/closed/open), sin sombra, caras alineadas. Anclas de ropa (ACC_AN/ACC_ANH/ACC_DIM) medidas de nuevo. Siguen: conejita, panda, búho.
- ✅ v452 (9/12): conejita mascota rehecha como bebé de la conejita de la Pandilla (blanca/crema, corona de flores rosas, bufanda verde, sin vestido). 12 poses + anclas de ropa nuevas.
- ✅ v453 (9/12): panda mascota rehecho como bebé del panda de la Pandilla (bufanda verde con flor rosa, bambú, sin gorra). 12 poses + anclas nuevas.
- ✅ v454 (9/12): búho mascota rehecho como bebé del búho de la Pandilla (azul con alas violetas, gorro de aviador con antiparras). 12 poses + anclas de ropa propias (antes usaba las genéricas). Con esto las 4 mascotas de la Pandilla quedan iguales a sus personajes.
- ✅ v455 (9/12): íconos de mundo, hoja 1 (daisy, city, pine, castle, beach, snowflake, fish, monkey, lollipop, cactus, dino, wand, cloud, cow, xmastree, pirate, circus, ferris, camp, ladybug) para 🌼🏙🌲🏰🏖❄🐠🐒🍭🌵🦕🧚☁🐄🎄🏴‍☠️🎪🎡🏕🐞. Falta hoja 2: 📚🌋🚂🌈🧸🦒🤖🏛🚒🏥✈⚽👻🍂🌍🏁.
- ✅ v456 (9/12): íconos de mundo, hoja 2 (books, volcano, train, rainbow, teddy, giraffe, robot, museum, firetruck, hospital, plane, soccer, ghost, leaf, globe, flag) para 📚🌋🚂🌈🧸🦒🤖🏛🚒🏥✈⚽👻🍂🌍🏁. Los 39 mundos tienen ícono propio. Recortador nuevo: iccut3.py (GR, STRICT, HOLES, HT, HOLEMAX).
- ✅ v460 (9/12): revisión de derechos de autor de las figuritas-personaje. Rehechas: sirena (parecía Ariel), genio (parecía el de Aladdín), cíclope (parecía Mike Wazowski), superhéroe (parecía Superman). El ogro de la hoja 10 salió igual a Shrek: se descartó y se hizo uno original (violeta, cuerno, cuchara). REGLA: en los prompts de personajes pedir diseño original y aclarar qué NO debe parecerse; revisar cada hoja antes de instalar.
- ✅ v461 (9/12): rehechas también las figuritas héroe (verde con hoja y bufanda naranja) y disfraz (violeta y plateado con luna), que recordaban a Superman.
- ✅ v467 (9/12): fondos del cuento "Elegí tu historia" (El misterio del bosque encantado): tl_bed, tl_cross, tl_fly, tl_pond, tl_door, tl_in. Rana, búho y brujita revisados: diseños originales (brujita con sombrero verde azulado remendado, pelo naranja, anteojos redondos). Fondos de noche con el tercio de abajo libre para las mascotas.
