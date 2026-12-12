# English Quest — Estado del proyecto (actualizado 6/12/2026 · v382)

## Qué es
PWA de inglés estilo Duolingo para una nena de 9 años. Un solo camino guiado,
voz (lee en inglés) + micrófono (escucha y corrige), cuentos ilustrados,
juegos arcade, modo baile, recompensas. Instalable como app en Android,
guarda el progreso, funciona offline.

## Live
https://nestorortegaaus-spec.github.io/english-quest/
(GitHub Pages, rama main — se actualiza solo con cada push)

## Estructura del repo (todo en la raíz)
- index.html        → la app entera (un solo archivo, 57 KB)
- manifest.json     → datos de la PWA (nombre, íconos, standalone)
- sw.js             → service worker (offline + hace que aparezca "Instalar app")
- icon.png          → ícono 512 (zorrito)
- icon-192.png      → ícono 192
- img/              → 20 imágenes (personajes, escenas de cuentos, sprites del juego de la isla)
- CLAUDE.md         → las reglas de trabajo del repo

## Arreglo del micrófono (subido el 27/11/2026)
El index.html ya incluye el ARREGLO DEL MICRÓFONO.
El arreglo: mensajes claros en pantalla cuando escucha ("Escuchando…",
"Te escucho…"), manejo de permiso de micrófono denegado, varias
alternativas de reconocimiento y comparación por similitud para que
le acepte la voz a la nena.

## Mundos (desde 27/11/2026)
- Mundo 1 · La pradera: el camino original (31 paradas, temas 0-11).
- Mundo 2 · La ciudad: Ropa, Escuela, Transporte, Lugares + frases "En la escuela" + cuento "El Perro Perdido".
- Mundo 3 · La naturaleza: Clima, Naturaleza, Zoológico, Frutas y Verduras + frases del clima + cuento "El Día de Lluvia".
- Mundo 4 · Gran aventura: Emociones, Deportes, Más Acciones, Profesiones + "Mi día" y "Más preguntas" + cuento "El Cohete a la Luna".
- Mundo 5 en adelante · Galaxias: repaso mezclando todos los temas, infinito.
- Cada mundo sube de nivel todos los juegos (nivel = número de mundo; el desafío final es un nivel más).
- Dificultad: Ladrillos (más filas, 5 columnas desde nivel 3, formas distintas, ladrillos de 2 golpes,
  pelota más rápida, bloques más cerca, paleta más chica); Memotest (6 → 8 → 10 pares, se tapan más rápido);
  Isla (más larga, más rápida, más pozos y cangrejos, cangrejos que caminan desde nivel 3);
  Escuchá (6 opciones y más rondas desde nivel 2).
- Juegos nuevos (inspirados en mecánicas de Lingokids, Duolingo ABC, Studycat, Monkey Junior y Gus on the Go):
  🔤 Deletreá (armar la palabra letra por letra), 🎈 Globos (reventar el que dice la voz antes de que se escape),
  👾 Monstruo (darle de comer lo que pide, con frases "I want a/some..."), 🗂️ Ordená (cada cosa a su caja),
  ✅ ¿Sí o no? (rápido, con rachas 🔥). Todos con niveles.
- 🚀 ¡Hablá!: decir la palabra en voz alta con el micrófono hace subir el cohete hasta la Luna
  (nivel 3+: se muestra en español y hay que decirla en inglés). Al final de cada mundo y, desde el mundo 3, en cada par de temas.
- Reconocimiento de voz más permisivo (acepta pronunciaciones aproximadas, por ejemplo "cut" por "cat"), también en las lecciones.
- 📸 Safari: 5 paisajes que rotan (SAFARI_SCENES: Bosque, Granja, Selva, Sabana, Nieve; arte ChatGPT img/safari_*.jpg, con posición de arbustos), cada uno prioriza ~65% sus animales (SAFARI_TAGS). 76 animales (SAFARI con f vuela/tierra y d dificultad 1-3); safariPool elige ~70% que nunca fotografió o le cuestan + ~30% conocidos, con voladores y de tierra.
- 📸 Safari de fotos (juego original del estilo "tocar lo que aparece"): la voz pide "Take a picture of the parrot!" y hay que sacarle la foto al animal que vuela o se asoma de los arbustos; las fotos quedan en un rollo. Rollo limitado. Fondo opcional img/safari_bg.jpg (window.SAFARI_BG).
- 🆕 Juegos 27/11: 🔠 Sopa de letras (grilla 6→8, 4-6 palabras, diagonales nivel 3+, al revés nivel 4+, palabras ocultas
  nivel 3+; al encontrar dice inglés+castellano), ❓ Adivinanzas (RIDDLES: 30 con 3 pistas en inglés; menos pistas = más
  puntos), 🔢 ¿Cuántos hay? ("How many apples?" → "There are seven apples!", números hasta 20, sin incontables).
  Rotan en GROT (12 tipos).
- ⏱️ Equilibrio (psicología del aprendizaje): cuenta minutos activos del día (S.play). Cada 20 min (configurable
  15/20/30) → descanso activo de 5 min al volver al camino/casa/sala (nunca corta una actividad): "Simon says" en
  inglés con voz (moverse, mirar lejos, tomar agua) y +5💎 al completarlo. Si nota cansancio (≥8 min y <45% de
  aciertos en las últimas 10) propone el descanso antes. Límite diario (default 60 min; 30/45/60/90/sin límite en panel
  de padres): aviso 5 min antes y pantalla "¡Muy bien por hoy! See you tomorrow!" con resumen; padres pueden dar +30
  min con la multiplicación. La Sala de Juegos se abre tras 2 paradas del día (primero aprender, después jugar).
- 🎓 Graduación (ciclo de vida sin muerte): a los 7 días de ser Grande (p.bigAt) la mascota avisa que está lista;
  la niña decide con "Despedir a…". Escena con mochila y frases, premio (🏅 S.medals + 60💎), queda en el muro
  "Amigos que crecieron" (S.home.grads) y llega un bebé nuevo de otra especie gratis. Postales en inglés de las graduadas
  (POSTCARDS, ~1 por día al abrir la Casa) con traducción y voz.
- 🤒 Enfermedad y costos (Casa de Amigos): se enferma sobre todo si se la descuida (hambre/suciedad <20 o 3 cacas:
  ~90% en 20 h; bien cuidada ~1% en 8 h). Enferma: pálida, termómetro, frases "I feel sick…", barras bajan x1.5, no juega.
  Botón 💊 Remedio: jarabe 8⭐, pastilla 12⭐, veterinario 25💎, con escenas. Nunca se muere.
  Comida: manzana, banana, zanahoria y leche GRATIS; frutilla 1⭐, queso 2⭐, galletita 2⭐, pizza 3⭐.
  Gastar ⭐ no baja el nivel 🌱 (lvl usa S.stars + S.spent).
- 🎒 Compañero de aventura: en la Casa de Amigos, botón "Llevar de aventura" (S.home.buddy). El elegido reemplaza al zorrito
  en el camino (con su etapa y accesorio), aparece con su carita en el cartel del relator y festeja en la pantalla de premio.
- 🎙️ Relator en todos los juegos (narr(), NARR): frases cortas en inglés + castellano hablado y cartelito, ligadas a lo
  que pasa (start, good, streak, close, miss, last, win, lose, pass, crash), espaciadas (≥9 s las comunes, ≥3 s las
  importantes), nunca encima de otra voz, rotando como mazo. Se dispara desde sGood/sBad y hooks en Ladrillos, Isla y Kart.
  Ladrillos ya no dice la palabra por bloque (la muestra escrita).
- 🏝️ Isla: al agarrar cada manzana la voz dice la palabra en inglés y después en castellano (sayBoth, voz es-AR);
  cartel grande arriba con dibujo + inglés + castellano; mezcla palabras del tema con muchas nuevas de otros temas.
- 🏡 Casa de Amigos = mascota virtual (inspirada en el diseño de Tamagotchi, propia y sin muerte):
  8 amigos para adoptar con 💎 (Zorrito gratis; 150-1100 💎). Los nuevos llegan como bebés; solo el Pingüino y el Dragoncito nacen de un 🥚 (4 toques).
  Crecen de a poco con cada cuidado (tamaño 55% → 100% a los 70 cuidados): Bebé (🍼) → Chiquito (25) → Grande (70). 5 necesidades que bajan con el tiempo real
  (hambre, diversión, limpieza, energía, cariño; S.home.pets[id].nd) y caca 💩 cada 4 h para limpiar. Pide atención con voz
  y "!" en el botón del camino. Acciones animadas: comer (la comida vuela a la boca, mastica, migas), jugar (juguete
  rebota y salta), baño (burbujas), dormir (luz baja, Zzz), mimos al tocarla (corazones; cuentan para crecer 3 por día).
  4 acciones al día = +15 💎. Se viste combinando accesorios de la tienda: uno por lugar (cabeza, cara, cuello, en la mano). Las posiciones están medidas para cada amigo y etapa (ACC_AN).
  POSES (arte nuevo por etapa): img/pet/<id>_<etapa>_<idle|closed|open|happy>.webp, cortadas de una hoja 2x2 de ChatGPT
  con scratchpad sheet.py (alineadas por los pies). Activar en POSE_SETS. Hecho: los 8 amigos completos (1-2-3). Parpadea, mueve la boca
  al hablar, boca abierta al morder, ojos cerrados al dormir, pose feliz en mimos/juego. Arte ChatGPT: img/friend_<id>.png y img/home_bg.jpg.
- 🕹️ Sala de Juegos (botón violeta del camino): juegos de premio que se compran con 💎 (Kart Quest 400; próximos 900/1600/2500)
  y se juegan gastando 🔮 cristales. 🔮 solo se ganan estudiando: 1 cada 3 paradas + 2 al cumplir la meta del día; máx. 5
  (configurable o apagable desde el panel de padres).
- 🏎️ Kart Quest: carrera pseudo-3D de 3 vueltas contra 5 rivales, 6 pilotos, 4 pistas (Playa, Ciudad, Nieve, Galaxia;
  se desbloquean saliendo 1°-3°). Portones con palabras: la voz dice "Go through the apple!" y pasar por el correcto da turbo.
  Al pasar un portón la voz dice la palabra en inglés y en castellano (sayBoth).
  Portones: 8 por vuelta, palabras distintas en cada vuelta, de todos los temas hasta el nivel del mundo (prioriza nuevas/difíciles).
  Choques: rebote lateral de ambos, el rival tambalea/gira y frena, sacudón de cámara, chispas y sonido de golpe.
  Arte (ChatGPT, completo): img/kart_<piloto>.png (fox, panda, koala, lion, bunny, robot; sin fondo, 360 px)
  y img/kart_bg_<pista>.jpg (beach, city, snow, space; panorama 1400 px).
- 🎨 Pintá: "Color the star yellow": elegir el color y tocar el dibujo (32 dibujos, 12 colores que rotan: salen primero los que menos vio, guardado en S.pnt; nivel 3+: solo escuchando). Al final de cada mundo y alternado con ¡Hablá! desde el mundo 3.
- 👨‍👩‍👧 Panel para padres: link "Para padres" en el inicio, protegido con una multiplicación. Muestra mundo y parada, racha, % de aciertos, gráfico de 14 días, palabras que más le cuestan (con audio), palabras dominadas, meta diaria (3/5/8/10) y empezar de cero.
- 🔥 Racha diaria: meta de 5 paradas por día; al cumplirla suma un día de racha y regala 20 💎 (si saltea un día, vuelve a 0).
- 🏪 Tienda (botón 💎 del camino): pestaña 👒 Ropa con 34 accesorios en 4 lugares, que se prueban y se ponen al compañero (se ven en el camino y en la casa) y 📒 álbum de 48 figuritas en sobres de 3 (25 💎), cada una con su palabra en inglés; las repetidas devuelven 5 💎.
- Se guarda qué palabras acierta y erra (S.hist) para el panel de padres.
- En los mundos 2+ los juegos rotan (9 tipos), así cada mundo tiene una mezcla distinta.
- 📖 Cuentos: 12 (+27/11: Un Día en la Granja, El Tesoro del Mar, El Cumpleaños de Unicornio, El Gran Concierto, también armados).
  Antes 8. Los 4 nuevos (27/11: La Fiesta en la Playa, El Pingüino y la Nieve, El Dragón y las Estrellas, El Picnic en el Bosque) tienen
  escenas ARMADAS por código (sc en cada página: fondo img/world_<id>.jpg + amigos con poses/ropa + objetos animados; storyScene()), sin ChatGPT.
  Se leen en las Galaxias (mundo 5+). Para sumar más: agregar cuentos con sc a STORIES.

- 🔒👧 v513 (12/12): **clave de padres por familia + "¿Quién juega?"**. (1) La clave ya no es la misma para todos: instalación nueva → pide CREAR la clave la primera vez; dispositivos que ya venían usando la app conservan la suya (migra a localStorage `zkPin`); se guarda en la cuenta de la familia (`families/{uid}/cfg/pin`, solo la huella SHA-256) y es la misma en todos sus dispositivos (la de la nube manda; si la nube no tiene, sube la del dispositivo). (2) "Me olvidé la clave" en el teclado: hay que entrar con la cuenta de la familia de ese dispositivo (Google o email; otra cuenta se rechaza) y elegir una nueva. (3) **¿Quién juega?** al abrir la app (y al volver después de 20 min afuera) si la familia tiene 2+ perfiles: cada chico toca su letra/color y entra a su progreso (guarda el del anterior primero). No aparece con 1 perfil, sin cuenta, ni en un dispositivo con avance suelto sin perfil. Probado en el simulador (crear clave, migración, clave de la familia entre dispositivos, olvido con cuenta equivocada y correcta, picker, cambio de perfil, 2 intentos inválidos a cfg → 403). **Falta: que el dueño publique las reglas nuevas (bloque cfg) en Firebase**; mientras tanto la clave funciona igual pero queda solo en cada dispositivo.
- 📌 EN COLA (12/12, pregunta del dueño sobre la clave de padres): hoy la clave de 4 números por defecto (PIN_H0 en index.html) es la del dueño y sería LA MISMA para todas las familias que compren → antes de vender: (1) al crear la cuenta de la familia, los padres eligen su propia clave (obligatorio); (2) guardarla en la cuenta de la familia y no en el progreso de cada chico (hoy S.pinH viaja con el perfil); (3) "Me olvidé la clave" = entrar con Google o email y contraseña y elegir una nueva. Va junto con la pantalla "¿Quién juega?".
- ✅ 12/12: **Entrar con Google probado en la app real** por el dueño desde la PC (Chrome): entró con el Gmail de la familia y apareció el perfil Valen (misma cuenta que había creado con email y contraseña).
- 🔑 v512 (12/12): **Entrar con Google** en la Cuenta de la familia (botón oficial de Google Identity Services + Firebase accounts:signInWithIdp, sin SDK; ID de cliente web 693496394789-8ev1…, público). Si la familia ya tenía cuenta con email y contraseña del mismo Gmail, entra a la MISMA cuenta (mismo uid, conserva perfiles) — probado en el simulador. Ojo: Firebase puede desactivar la contraseña de esa cuenta y dejar solo Google (email sin verificar). Para que ande en la app real falta que el dueño agregue https://nestorortegaaus-spec.github.io en "Orígenes de JavaScript autorizados" del cliente OAuth en Google Cloud. Riesgo a probar: iPhone con la app instalada (ventana emergente de Google).
- ✅ 12/12: **progreso de Valen migrado a su perfil** en la nube (Zokio, cuenta de la familia del dueño). Verificado en la consola: 1 perfil "Valen", parts=1 (p00), 156 KB, v511, se volvió a guardar 35 s después de crearlo. Su progreso entra en 1 solo pedazo; el tope es 20 pedazos de 250 KB (~5 MB).
- ✅ 12/12: **Cuenta de la familia probada contra el Firebase real** (zokio-acc63, reglas publicadas por el dueño 2:34): crear cuenta, perfil con el progreso del dispositivo, otro dispositivo entra y lo recupera, guarda y el primero baja lo nuevo; otra familia y alguien sin cuenta no pueden leer (403); nadie puede regalarse el pase (403). Las 2 cuentas de prueba (example.com) se borraron con "Borrar cuenta" y no quedaron datos.
- ☁️ v511 (12/12): **Etapa 2 empezada — Cuenta de la familia** (zokio.js, Firebase propio `zokio-acc63`). En el Panel para padres: crear cuenta / entrar con email y contraseña, "me olvidé la contraseña", **perfiles** por chico (hasta 6), "Jugar acá" (baja el progreso de ese perfil a este dispositivo), guardado automático cada 3 min y al salir de la app, borrar perfil y **borrar cuenta** con todos los datos (privacidad). Progreso partido en pedazos de 250 KB (families/{uid}/kids/{kid}/p/p00..). **Dos dispositivos:** la nube solo acepta un guardado si nadie guardó en el medio; si otro guardó, este baja lo nuevo y lo suyo queda de respaldo local (`zkPrev`) — unir los dos progresos: pendiente. Reglas en `firestore.rules` (cada familia solo lo suyo; families/{uid} con pase/pagos: solo admin). **Arreglo importante en sw.js:** el service worker guardaba en caché respuestas de otros sitios (habría devuelto progreso viejo de la nube); ahora solo guarda archivos de la app y fuentes. Probado con el simulador de Firebase: cambio de dispositivo, juego simultáneo, segundo perfil desde cero, 5 intentos de otra familia bloqueados (403), borrar cuenta. Pendiente: que el dueño publique las reglas en Firebase; login con Google; pantalla "¿Quién juega?" al abrir; pasar el progreso de Valen a su perfil (lo hace el dueño desde el panel: Crear cuenta → Agregar perfil → "sí, con el progreso de este dispositivo").
- ✅ 12/12: **cuentas de Zokio listas** (hechas por el dueño con Claude in Chrome): Gmail del negocio con verificación en 2 pasos y códigos de respaldo; **Cloudflare** plan Free (2 pasos por email; pendiente opcional del dueño: app autenticadora + códigos de respaldo); **Firebase proyecto `zokio-acc63`** (Spark, sin Analytics). Todo separado de MOX. Siguiente: configurar Firebase (app web, Auth, Firestore) y Cloudflare Pages.
- ✅ 12/12: el dueño creó el **Gmail de Zokio** (dirección guardada fuera del repo). Faltan: verificación en 2 pasos, cuenta de Cloudflare y proyecto Firebase "zokio" (Spark) con ese mail.
- 🧼 v510 (12/12): dibujos nuevos de **clean** (nena mostrando las manos limpias con jabón y burbujas) y **empty** (vaso vacío con el nene sorprendido), mismo nombre de archivo en img/alb/ (CACHE subido). "clean" vuelve a mostrar dibujo en los juegos (ART_OFF vacío).
- 🧼 v509 (12/12): **"clean" mostraba un plato brillante que se veía como un pizarrón** (juego Hablá, avisó el dueño). La imagen era la correcta (img/alb/clean.webp), pero el dibujo no se entendía. Arreglo: lista `ART_OFF` en index.html → en los juegos "clean" usa el emoji 🧼 hasta rehacer el dibujo (prompt pasado al dueño; al recibirlo, guardar con nombre nuevo y sacarlo de ART_OFF). Lección: la auditoría verifica "archivo = palabra", no "el dibujo se entiende". EN COLA: revisión a ojo de todas las figuritas de palabras abstractas (adjetivos, verbos, emociones) en hojas de contacto y rehacer las ambiguas (candidata: "empty" = nene tomando de un vaso).
## Estado de features (funcionando)
- 🐺 v508 (12/12): piezas animadas del Lobo de Hielo (img/cb/r/wolf_full|body|head|tail.webp + RIG en cards.js, encajadas automáticamente contra el dibujo entero): en la pelea respira, mueve la cabeza y menea la cola como los demás. Lobo completo.
- 🐺 v507 (12/12): arte completo del **Lobo de Hielo**: sus 8 cartas con él haciendo cada poder (img/cb/c/p/wolf_*.webp), retrato VS (img/cb/v/wolf.webp), poses de piña/patada y de golpe/sale volando (img/cb/m|h/wolf_a|b.webp) y **2 efectos nuevos animados** de 4 cuadros: aullido helado (fx/howl0-3) y colmillos de hielo (fx/fang0-3), con sonido propio (aullido y mordisco con tintineo de hielo). Falta solo la hoja de piezas para animar (cabeza/cuerpo/cola, img/cb/r/wolf_*).
- 👧🧒 v506 (12/12, dueño): los vecinos de la isla y del cuento "La Pelota Roja" ya no se llaman Lina y Dani: ahora son **Lola** (nena) y **Tobi** (nene). Imágenes renombradas (img/lola.png, img/tobi.png) y lo guardado (ropa, accesorios, pedidos) se pasa solo a los nombres nuevos.
- 🐺 v505 (12/12, dueño "nuevos guerreros normales"): **Lobo de Hielo** (agua 💧, vida 330, rápido) en la 🏰 Casa de Guerreros por 2000 💎, con sus 3 etapas (bebé, guerrero con armadura, maestro con corona y capa) y 4 poses cada una (img/cb/f/wolf*.webp, recortados de la hoja de ChatGPT). 2 cartas propias: **Ice Howl** (pega a todos y se cubre) y **Frost Fang** (mordisco al más débil que lo congela 💤). También aparece como rival en el Planeta de Hielo. Pendiente de arte: retrato VS, poses de piña/golpe, arte de sus cartas y efecto de hielo propio.
- 🌌 v504 (12/12, dueño): los 4 legendarios de la Arena cuestan **3000 💎** (los guerreros comunes siguen en 2000 💎).
- ⚔️ v503 (12/12, dueño "los guerreros están baratos"): en la Arena Mágica, la 🏰 Casa de Guerreros cobra **2000 💎 cada guerrero** (antes 180–250) y también cada legendario (antes 800). Textos que decían 800 💎 actualizados.
- 🎓 v502 (12/12, dueño "no puede comprar una mascota que ya tuvo"): en la Casa, las mascotas que ya se graduaron ya no se venden ni se pueden volver a criar: en la fila de amigos aparecen con 🎓 y su nombre (sin precio), al final, y al tocarlas avisa que ya creció y te manda postales. Los amigos sorpresa ya excluían a los graduados.
- **12/12 · Landing: portada nueva** — arriba "ZOKIO", "Tu socio para aprender inglés", "Lecciones, cuentos y juegos para chicos de 6 a 12 años" y botón "Probá gratis"; debajo el zorro con sus amigos y un globo "¡Hola, socio!" (texto real, no dentro de la imagen). Imagen para compartir en redes: `landing/img/og_hero.webp`.
- 🩺 v501 (12/12, dueño "que se revise solo cada 48 h"): nueva auditoría automática `node tools/audit/audit.js` (errores JS, 404, peso y tiempo de cada pantalla y juego con CPU lenta, palabras sin dibujo, dibujos nuevos para revisar a ojo, rondas sin sayCut). Corre cada 48 h con una tarea programada de Claude que arregla lo claro y anota el resto acá. Primera corrida, arreglado: Karaoke seguía corriendo al salir y daba error en el juego siguiente; fondo de paisaje semanal pedido como .webp (404, ahora mgBgUrl); Buggy 3,4 MB → miniaturas de pistas; la Sala ya no precarga Letter Pop y Maze (1,8 MB).
- 🏗️ v501 (12/12, dueño): Isla del Mar con todos los lugares ocupados: la misión "Construí algo en la Isla del Mar" quedaba trabada; ahora se saltea si no hay lugar libre (también "Construí 1 edificio" en la isla principal).
- 🦁 v500 (12/12, dueño): Arena Mágica, al león le faltaba el pedazo de abajo de la cola (la curva que se une al cuerpo). Se recortó de nuevo img/cb/r/lion_tail.webp desde lion_full.webp con la curva completa, se corrió 3,5% para que quede metida debajo del cuerpo y se ajustó el punto de giro (RIG.lion en cards.js).
- ⚡ v499 (12/12, dueño "buscá más lentitudes"): medí cada pantalla y juego (descargas y tiempo). Arranque de la app 5,7 → 3,1 MB (Letter Pop, Maze y el juego de la isla ya no cargan sus imágenes al abrir la app: lpPreload/mzPreload al entrar a la Sala o al juego, loadSprites al empezar startIsland). Álbum 3,6 → 0,7 MB (loading="lazy" en los libros). Tienda de pistas del Runner 3,4 MB → 150 KB (miniaturas run/bg_*_s.webp). Kart Quest 5,2 → 0,7 MB (personajes y autos en .webp; fondos de pista con miniatura *_s.webp y el fondo grande solo de la pista elegida).
- ⚡ v497 (12/12, dueño "la app está lenta, la isla también"): openHome() precargaba ~300 dibujos de TODAS las mascotas (12,5 MB) cada vez que se entraba a la Casa; ahora solo los de sus mascotas (1,2 MB). La fila de amigos usa miniaturas img/friend_*_s.webp (12 KB en vez de 250 KB). Isla: sin sombra drop-shadow en los personajes que caminan (se recalculaba en cada cuadro) y contain:layout paint. Álbum: imágenes con loading="lazy".
- 🎁 v496 (12/12, dueño): regalo único de 3 🔮 (S.gift1212crys) porque los gastó probando juegos; aparece el aviso "🎁 ¡Regalo! Te damos 3 🔮".
- 🗑️ v495 (12/12, dueño): se eliminaron de la app Portal Rush y Cristales del Caos: salen de la Sala de juegos, se borraron prush.js y chaos.js, y se sacan de los juegos comprados (S.carts) de quien los tenía. Las imágenes img/prush/ quedan porque Letter Pop las usa. FUNCIONAL.md actualizado.
- 🔊 v494 (12/12, dueño "aparece melena y dice hello"): al pasar a la pregunta siguiente se corta la voz de la anterior (sayCut() en index.html, llamado al empezar cada ronda de 24 juegos + lecciones). En teléfonos lentos la palabra vieja sonaba sobre el dibujo nuevo. Revisión completa de los 1.431 dibujos del álbum contra su palabra: ninguno muestra otra cosa. Se limpiaron kangaroo y vaccine (tenían un pedazo de otro dibujo) y se corrigieron 5 traducciones para que coincidan con el dibujo (uniforme, gruñón, carpintera, abogado, aburrido). EN COLA (arte): rehacer jaguar (igual al leopardo), dune (no parece médano) y pebble (parece piedra grande).
- 📍 v493 (12/12, dueño): Isla del Mar (isla.js): cuando la misión pide entrar a un edificio (acuario, heladería, faro azul, cofre), arriba de ese edificio aparece un cartel amarillo con su nombre en castellano y una flecha 👇 que salta. La ayuda de la misión muestra el dibujo del edificio y dice "Es este edificio: Acuario".
- 🧠 v492 (12/12, dueño): "Repaso de hoy" (learn.js): en "✍️ Escribila en inglés" ahora hay 🔊 para escuchar la palabra. Al pasar a la pregunta siguiente se corta la voz de la anterior y se espera un poco más (2,1 s / 2,8 s); antes, con un teléfono lento, aparecía la pluma mientras la voz todavía decía "sofa".
- **v491 (12/12)** Maze Quest: personajes caminando +30% más rápido (zorrito 1.6→2.1, nubes 1.1→1.43 base; las nubes siguen más lentas que el zorrito).
- Camino con niveles, estrellas, vidas (corazones)
- Lecciones con voz + micrófono
- Cuentos ilustrados (5 escenas) con narración y traducción ES
- Juego "Word Blaster" (paleta arriba, zona libre para el dedo, power-ups) + versión difícil
- Juego "Isla" (plataformas estilo Adventure Island, el zorrito corre y salta, junta manzanas-palabras)
- Memotest (parear palabra ↔ emoji con voz)
- Escuchá y tocá: la voz dice una palabra y se toca el dibujo correcto entre 4 (botón 🐢 para oírla lento). 4 paradas en el camino
- Camino dibujado: sendero en curva, paradas 3D por color, zorrito guía
- Elegir voz (botón 🎙️ Voz en el camino): voz "Original" del teléfono sin retoque (por defecto) + 12 personajes con voz de EE.UU. (Oso, León, Panda, Koala, Búho, Elefante, Tortuga, Zorrito, Perrito, Delfín, Gatita, Hada). Se guarda aparte del avance
- Botón Atrás de Android: vuelve al camino (y del camino al inicio), no cierra la app
- Empezar de cero: mantener apretada la portada 3 segundos (para el adulto)
- Modo baile
- Cofres / recompensas
- Instalable como app con logo, offline
- 🧠 Aprender mejor (learn.js, v465, informe pedagógico del 9/12):
  - Repaso espaciado real (S.srs): cada palabra vuelve a los 1, 3, 7, 21 y 60 días; si falla baja 2 cajas. Caja ≥3 = "firme".
    Las que tocan hoy se mezclan en las lecciones (hasta 2) y se practican en la misión "🧠 Repaso".
  - Más producción: "¿Cómo se dice?" pasó a "✍️ Escribila" (armar la palabra con letras); en frases, a "Armá la frase".
    "Ya lo dije ✓" aparece recién después de intentar con el micrófono.
  - Tope de 2 lecciones nuevas por día (S.newCap, panel de padres → Ajustes; 0 = sin tope).
  - Misiones de hoy: botón 🎯 Misiones (misma fila que Mi Isla y la Sala, v468) que abre Desafío del día · 🧠 Repaso · 📖 Cuento · 🗣️ Charla.
    💎15 cada una, las 3 = sobre de figuritas. S.mis / S.misLog.
  - Panel de padres: tarjeta "🧠 Cómo aprende" (firmes, nuevas, flojas, minutos estudio vs juego desde S.tml, misiones de la semana).
- 🌐 Landing de promoción (landing/index.html, 9/12): https://nestorortegaaus-spec.github.io/english-quest/landing/
  Botón "Descargar gratis" (instala la PWA: aviso nativo de Chrome o instrucciones Android/iPhone) y "Suscribirme" (por ahora "Muy pronto";
  la pasarela va a ser Ualá Bis). Capturas en landing/img/ con datos de ejemplo (nombre inventado "Sofi", nada de la nena real).
  10/12: el dueño eligió la versión B (capturas a todo el ancho + 6 diferenciales con íconos 3D + "Todo incluido" + historia del creador). Se borraron a.html, b.html y c.html.
  10/12: por pedido explícito del dueño, el diploma de ejemplo de la landing dice "Valen" (excepción autorizada por él a la regla de no usar el nombre de la nena).
- 🔧 v471 (10/12): isla, primer plano: la gema del precio ya no ocupa todo el botón (número más grande); medalla y bufanda ubicadas
  en el pecho/cuello de Lola y Tobi (caminan de perfil) y medalla más chica en las mascotas (CU_ADJ en isla.js).
  Casa: al arrastrar comida o juguetes (p. ej. el osito) el objeto ahora se ve mientras se mueve (antes la copia quedaba vacía).
- 🎒 v490 (12/12, dueño): juego "La mochila" (games6.js): abajo ahora va SIEMPRE la frase en inglés que dice la voz ("I need a pencil and a book."), en todos los niveles; antes mostraba la lista en castellano y solo en los niveles 1-2. El castellano queda escondido detrás de "👀 Ver en castellano".
- 🔇 v489 (12/12, dueño: "que la app detecte el problema y que no vuelva a pasar"; en la tablet/celular de la nena la voz se arregló con Ajustes → Aplicaciones → Chrome → Forzar detención):
  - Detección: say() mira si el teléfono arranca a hablar (onstart/onend). Si 3 frases seguidas no arrancan (con la app visible y después del primer toque), aparece el cartel "🔇 ¡No se escucha la voz!" con pasos según el equipo (Android: forzar detención de Chrome, volumen multimedia, Texto a voz → Inglés EE.UU.; iPhone: tecla de silencio, cerrar la app, Contenido leído → Voces; PC: volumen y navegador). Botón "🔊 Probar de nuevo" y "Seguir sin voz"; una vez por sesión. El botón 🔧 de la pantalla 🎙️ Voz también lo abre si falla.
  - Prevención: al pasar a segundo plano se corta la voz y al volver se limpia la cola (visibilitychange/pagehide/pageshow), que es cuando Chrome Android se suele trabar. A la 2ª falla seguida se intenta arreglar sola (limpia la cola y vuelve a la voz Original).
  - EN COLA (solución de fondo, también pedida en el brief de FUNCIONAL.md): audio PREGRABADO de palabras y frases (generado una vez y guardado como archivos), así la app no depende del motor de voz del teléfono. Empezar por las palabras del vocabulario; la voz del teléfono queda de respaldo.
- 🔧 v487–v488 (12/12, dueño: "se quedó sin voz", también en las postales): la pantalla 🎙️ Voz no tenía acceso desde ningún lado → v488: botón "🔊 Voz" arriba en el panel de padres. la voz sale del motor del teléfono (en la prueba automática funciona). Botón "🔧 No se escucha la voz" en la pantalla 🎙️ Voz: cancela la voz trabada, vuelve a la voz Original, cuenta las voces del teléfono, prueba "Hello! Can you hear me?" y dice qué hacer (volumen multimedia, reabrir la app, Ajustes → Texto a voz → datos de Inglés EE.UU., actualizar Servicios de voz de Google). say() guarda el último error de voz en SAY_ERR para mostrarlo ahí.
- 🎒 v486 (12/12, dueño): en la fila de amigos de la Casa, la mochila del compañero de aventura pasó a la esquina de arriba a la IZQUIERDA para no tapar el "!" rojo de necesidad (arriba a la derecha); en los de otro planeta, que ya tienen 🪐 arriba a la izquierda, va abajo a la izquierda.
- 💌 v485 (12/12, dueño): postales: se muestran recién cuando cargaron el fondo y el personaje (pcPreload, máx. 2,5 s); el castellano queda escondido y aparece "🤔 ¿No entendiste? Ver en castellano" a los 10 s o después de tocar 🔊 Escuchar; en la lista de postales ya no va la traducción. Casa: los 4 amigos de otro planeta (Magmi, Glaci, Flori, Nebu) no tenían frases propias y casi no hablaban → frases nuevas en pets.js; y si el Android deja la voz "trabada" (speechSynthesis.speaking siempre true) la mascota ya no se queda callada: a los 12 s de la última frase se cancela y vuelve a hablar.
- 🎮 v484 (12/12, dueño): Maze Quest, Cristales del Caos y Portal Rush quedan comprados gratis en la app de prueba (migración en index.html, sin gastar gemas; se siguen jugando con 🔮) para que el dueño decida si se quedan o se sacan. Letter Pop: se apagaron los niveles de tarjetas con dibujo (cada 3 niveles, 9×9 con portal) porque no gustaron: CARDM_PRE devuelve false y todos los niveles son con las piezas normales.
- 🏷️ v482 (11/12, dueño: "va Zokio"): la app pasa a llamarse **Zokio** (título, portada "Zo**kio**", manifest, diplomas de cert.js v10, reporte semanal a padres, passkey del panel). v483: el zorro también se llama **Zokio** (Casa, charlas, cuentos, guía, Kart "Hi! I am Zokio"); en las oraciones en inglés de los cuentos sigue "Fox" porque enseña la palabra. Landing también renombrada (textos + diploma de muestra regenerado con "Zokio", diploma.webp?v=3).
- 🪐 v476 (11/12, PRUEBA con Valen antes de la versión paga): 4 mascotas de OTRO PLANETA = bebés de los legendarios de la Arena: Magmi (Magmaraptor), Glaci (Glacior), Flori (Floralux), Nebu (Nebulyx). En la tienda de la Casa a 5.000 💎, llegan en huevo de cristal (img/pet/<id>_0.webp), 3 etapas (una sola pose por etapa: las 4 poses son la misma imagen), halo dorado que late, marco dorado y sello 🪐 "De otro planeta". Arte ChatGPT recortado con rembg. v477 (dueño): logro + gemas → Magmi 5 mundos, Glaci 10, Flori 15, Nebu 20 (apDone = S.world−1) y además 5.000 💎; en la tienda se ven los huevos de cristal en color con 🔒 N 🌍 hasta lograrlo. Poses de ChatGPT (idle/happy/closed/open × 3 etapas, recortadas con rembg alineando cada fila): ✅ Magmi (v478), ✅ Glaci (v479), ✅ Flori (v480), ✅ Nebu (v481): las 4 completas.
- 🎵 v472 (10/12): 5 mejoras del informe de pedagogía (canta.js): 1) canciones con melodías conocidas de dominio público y letra propia (Animales, Colores, Comida, Números, Cuerpo, Saludos), 3 pasos Escuchá → Repetí → ¡Cantá! con karaoke, botón en la Casa; 2) errores sin castigo: no se pierden corazones, la pregunta errada vuelve al final; 3) cuento "La bolsa de sorpresas" armado con las palabras de la unidad, con 2 finales; 4) al terminar una parada: "¿Y ahora? Elegí vos" (cantar / cuento / seguir); 5) palabra nueva: primero reconocerla (escuchar/elegir) y recién al final decirla o escribirla. Estado en S.canta (S.song es del Karaoke).
- ⚔️ v473 (10/12): Arena, mapa de niveles: botón "👥 Equipo" arriba para cambiar el equipo sin salir del juego; al tocar "¡Listo, a pelear!" vuelve al mapa (TRET en cards.js).
- 🔊 v474 (10/12): todos los micrófonos (micWidgetHTML) traen un botón 🔊 amarillo al lado para escuchar la palabra otra vez, sin límite. Corta el micrófono antes de hablar (en Android no suena mientras escucha) y no cuenta como error. Repite el objetivo del micrófono o lo último que dijo la voz (SAY_LAST_TXT, micHear). En ¡Hablá! se sacó el 🔊 viejo.
- 🧩 v475 (10/12): Frases, frase larga: la bandeja de palabras armadas no crecía (los hijos de .g2 se achicaban por flex) y los renglones quedaban encima del banco. Arreglo: .g2.ph>*{flex-shrink:0} y justify-content:safe center (si no entra, se desliza).
- 🦊 v470 (9/12): la app pasa a llamarse **Yupiko** (manifest, título, portada, diplomas de cert.js, texto del reporte semanal).
  Landing rediseñada estilo Duolingo: poco texto, hero grande, circuito Aprende → Gana gemas → Desbloquea, Sala de juegos con precios en 💎,
  Arena Mágica con capturas de la batalla, precios (14 días gratis sin tarjeta y sin débito automático; USD 10 hasta 3 perfiles,
  USD 12 hasta 5, USD 15 hasta 20). Pendiente antes de cobrar: perfiles múltiples, control de la prueba de 14 días y pago con Ualá Bis.
- 📖 Elegí tu historia (tale.js, v466): cuentos para leerle a su mascota antes de dormir. Protagonistas = sus mascotas
  (la de aventura y otra suya, con sus apodos), 3 decisiones y 2 finales, frase mágica con el micrófono, karaoke, tocar = traducción.
  Al final la mascota se duerme (+25 Cariño, +20 Energía) y cuenta como misión 📖. Piloto: "El misterio del bosque encantado".
  Se abre desde la misión 📖 y desde la Casa. Fondos: img/story/tl_bed, tl_cross, tl_fly, tl_pond, tl_door, tl_in (720×720, v467).

## 🗺️ Plan para la versión paga (acordado con el dueño el 10/12/2026 — seguir en este orden)

Quién hace cada paso: **dueño** (decisiones/trámites con su nombre) o **Claude** (código). Las propuestas detalladas están en el backlog, sección "💰 Monetización y cobro".

**Etapa 0 · Decisiones y trámites (antes de programar)**
   - **Estado 12/12/2026:** ✅ nombre elegido: **ZOKIO** (la app ya se llama Zokio). ⏳ Queda pendiente del dueño, para cuando tenga el dinero: registrar ZOKIO en el INPI (clases 9, 41 y 42, ~$129.000, idealmente con consulta a un agente de PI por TOKYO) y comprar dominios (zokio.com.ar + zokio.app). Mientras tanto se avanza con las etapas 1 y 2 usando cuentas gratis: Gmail de Zokio, Cloudflare Pages (dirección gratis *.pages.dev) y Firebase en plan gratis Spark (sin tarjeta).
   - **Decisiones del dueño para el paso 1 (10/12, parciales):**
     - Durante los 14 días: todo abierto, avanza todos los mundos que quiera.
     - Después de la prueba sin pase: puede repetir los mundos que ya hizo (dan gemas); los mundos nuevos con candado y el progreso congelado (al pagar sigue donde estaba).
     - Los juegos que compró con gemas en la prueba los sigue jugando; no puede comprar juegos nuevos.
     - Cuida a sus mascotas; no puede comprar nuevas. Las gemas se siguen acumulando para cuando tenga el pase. Diplomas con pase.
     - **Mascotas: no se regalan nunca más en la app paga** (sacar la sorpresa de la 1ª generación). Todas se compran con gemas; las exclusivas (ex:1) pasan a la tienda.
     - Despedir a la mascota es opcional: sin pase puede no despedirla y seguir jugando con ella.
     - Pesos: conversión a 1 USD = $1.616, actualizable cada 3 meses (el pase ya comprado no cambia). Pases de varios meses en un pago con descuento.
     - Cartel no agresivo para desbloquear los mundos nuevos con el pase.
     - Confirmado 10/12: cartel UNA vez por día + candado en los mundos nuevos (nunca a quien tiene pase); cuentos y canciones de sus mundos libres; pases 3m −10%, 6m −20%, 12m −30%.
     - Despedir sin pase: permitido con aviso "si la despedís, para adoptar otra vas a necesitar el Pase" (solo a quien no tiene pase).
     - Sin pase: Mi Isla entra y decora con lo que tiene (no compra); ropa/accesorios usa lo que tiene (no compra); charla con la mascota libre; misiones, trofeos y racha siguen; álbum junta figuritas de sus mundos; diploma ganado en la prueba se puede imprimir, niveles nuevos con pase; panel de padres siempre libre.
     - Prueba: hasta 3 perfiles; una prueba por familia sin controles extra; pase vencido = mismo estado que post-prueba, aviso 3 días antes, sin cobro automático.
     - Gemas sin tope. Pesos redondeados: Familia $15.999, Familia grande $19.499, Escuelas $24.499 (y los pases largos con su descuento).
     - Escuelas (10/12): se arranca SOLO con docentes particulares e institutos de inglés (los chicos usan Zokio en casa, el docente tiene un panel: quién practicó, palabras difíciles, asignar un mundo). Plan con renovación anual (año escolar). Docente e instituto = MISMO plan, sin "a consultar": hasta 20 alumnos USD 25/mes, hasta 40 USD 40/mes, año escolar 10 meses pagando 8; más de 40 = plan de 40 + alumnos extra sueltos a precio bajo (USD 0,80/alumno/mes = $1.299; año escolar USD 6,40 = $10.399; CONFIRMADO). El precio se calcula solo según la cantidad de alumnos. Escuelas con tablets, más adelante.
     - Mascotas especiales (10/12): las 21 que antes llegaban de sorpresa pasan a la tienda y se desbloquean al conquistar el mundo que les corresponde (Sabana → leoncito/jirafa, Polo → foca…); sin ventajas en el juego; brillo y marco dorado, sello Especial, ficha en inglés con dato curioso, postales propias, ~4.000 gemas. Idea del dueño: las ESPECIALES son de OTRO PLANETA (como los legendarios de la Arena) — CONFIRMADO dos grupos: 🌍 las 21 terrestres en la tienda al conquistar su mundo (2.500–3.000 gemas) y 🪐 especiales de otro planeta = versiones BEBÉ de los 4 legendarios de la Arena (Magmaraptor, Glacior, Floralux, Nebulyx): huevo de cristal, 3 etapas, brillo + marco dorado + sello "De otro planeta", ~5.000 gemas o logro grande (ej. 5 mundos). Arte nuevo con ChatGPT.
     - Sin pase (después de la prueba o de un pase vencido): **máximo 5 paradas del camino por día** (lecciones o mini juegos de inglés del camino) en sus mundos. Al llegar: "🌙 ¡Por hoy practicaste un montón! Mañana tenés más paradas (con el Pase Zokio, sin límite)". No cuentan el repaso "¿Te acordás?" ni la Sala (que ya se limita con cristales 🔮). Confirmado 10/12.
     - CONFIRMADOS 10/12: aviso en el panel de padres "lleva X días sin aprender palabras nuevas" y oferta para volver (−20% en el pase de 3 meses a los 30 días sin pagar); eventos de temporada solo con pase (Navidad, vacaciones de invierno, Día del Niño: mundo o mascota especial esas semanas).
     - ✅ PASO 1 CERRADO (10/12/2026). Siguiente: pasos 2 y 3 (dueño) y paso 4 (Claude).
1. **Definir el producto** (dueño + Claude): qué queda gratis después de los 14 días y qué destraba el pase; precios en USD y en pesos.
2. **Legal e impositivo** (dueño): contador (monotributo, Factura E, separado de MOX) y registrar la marca **Zokio en el INPI** (tarda meses: iniciarlo ya).
3. **Cuentas propias de Zokio** (dueño): email de Zokio, dominio (ej. zokio.app), verificación en dos pasos en Google, GitHub y Ualá.

**Etapa 1 · Base técnica**
4. **Repo privado + dos canales** (Claude): la dirección actual = canal de PRUEBA (Valen); el dominio = canal ESTABLE (clientes). Nada nuevo llega a clientes sin pasar por Valen; "publicalo" = pasar prueba → estable. Hacer privado el repo es gratis, pero GitHub Pages desde repo privado requiere GitHub Pro (~USD 4/mes). Recomendado: **Cloudflare Pages** (gratis, repo privado, dominio propio y una dirección por rama = los dos canales). Pasar el repo a privado RECIÉN cuando la publicación nueva ande: si no, el link actual se cae y Valen se queda sin app.
5. **Proyecto Firebase propio** (dueño lo crea con el email de Zokio, plan gratis + tope de gasto; Claude lo configura). Nunca el de MOX.

**Etapa 2 · Cuentas y perfiles**
6. **Login de padres** (Claude): email o Google, "olvidé mi contraseña", sesión que queda iniciada.
7. **Perfiles de chicos** (Claude): "¿Quién juega?" con la mascota; apodo, sin email/fotos/apellido; límite según el plan; panel de padres con PIN.
8. **Progreso en la nube** (Claude): Firestore por perfil, funciona sin internet y sincroniza; **subir el progreso actual de Valen a su perfil**. Probar mucho con Valen.
9. **Reglas de seguridad** (Claude): cada familia ve solo lo suyo; plan y pase solo los cambia la cuenta de administrador.

**Etapa 3 · Lo que hace que se pague**
10. **Prueba de 14 días + versión gratis limitada** (Claude): reloj desde la creación de la cuenta, avisos, informe al padre al terminar ("aprendió X palabras") y lo bloqueado del pase.
11. **Panel de administrador** (Claude, solo para el dueño): familias, quién está en prueba / pagó, botón para activar el pase a mano.
12. **Pagos** (dueño abre las cuentas, Claude conecta): Argentina con link de Ualá Bis + código de la familia y activación manual; exterior con Lemon Squeezy + Payoneer y clave de licencia; moneda según el país.

**Etapa 4 · Antes de abrir al público**
13. **Términos de uso y privacidad** (Claude redacta, dueño revisa), con cuidado especial por ser datos de chicos; email de soporte.
14. **Contenido detrás del login** (Claude): lo pago se carga desde Firebase solo con pase activo (anti copia). Puede ir después del lanzamiento.
15. **Prueba con 5 a 10 familias conocidas** (dueño invita): gratis a cambio de comentarios.
16. **Lanzamiento**: la landing apunta al canal estable y los botones "Probar gratis" y "Suscribirme" pasan a funcionar.

**Etapa 5 · Después**: panel para escuelas, "Regalá Zokio", recomendados (1 mes gratis), pago automático con Ualá.

Pasos 1–3 los hace el dueño en paralelo mientras Claude hace 4–9. Lo más lento es la marca en el INPI.

## 🏗️ Arquitectura y límites (acordado con el dueño el 12/12/2026 — la app está SIEMPRE en desarrollo)

**Esquema:** Cloudflare Pages = código de la app (2 canales: prueba/Valen y estable/clientes) · Cloudflare R2 = imágenes y sonidos · Firebase Auth = cuentas de padres · Firestore = perfiles, progreso, pases, pagos, métricas. El celular guarda solo una COPIA para jugar sin internet; el progreso de verdad vive en la nube y se ve desde cualquier dispositivo (dueño: "el progreso no puede quedar en la memoria del celular").

**Límites medidos (12/12):**
| Qué | Hoy | Límite | Qué hacemos |
|---|---|---|---|
| Chicos jugando a la vez | — | sin límite práctico (la app corre en el celular) | nada |
| Instalaciones nuevas por mes | — | GitHub Pages ~100 GB/mes ≈ 30.000; Cloudflare: ilimitado | pasar a Cloudflare (Etapa 1) |
| Peso del repo (historial) | 124 MB (GitHub) | recomendado < 1 GB; crece ~7 MB/día por las imágenes | **imágenes fuera del repo, en R2** (ver abajo) |
| Archivos publicados | 3.731 | 20.000 por publicación (Cloudflare Pages) | deja de importar con R2 |
| Descarga al abrir la app | 3,1 MB | tope propio 3,5 MB (auditoría) | todo lo nuevo se carga al entrar a esa parte |
| Progreso en el celular (localStorage) | sin medir | ~5 MB por sitio | copia local en IndexedDB + la nube como fuente (Etapa 2); medirlo en la auditoría |
| Documento de progreso en Firestore | hoy TODO S en 1 documento (cloudsync.js) | 1 MB por documento | dividir en partes: palabras, álbum, mascotas, isla, arena, economía |
| Escrituras Firestore | ~25 por chico por día | Spark (gratis): 20.000/día ≈ 800 chicos activos | pasar a Blaze (pago por uso) con tope de gasto |
| index.html | 5.300 líneas / 760 KB | sin tope duro (riesgo: lentitud y errores cruzados) | seguir sacando partes a archivos que se cargan al usarlos |

**Decisión: imágenes fuera del repo (Etapa 1, junto con el repo privado):** el código queda en GitHub con historial completo (crece pocos MB por año); dibujos, fondos y sonidos van a **Cloudflare R2** (10 GB gratis, tráfico de bajada siempre gratis, después ~USD 0,015/GB/mes; puede pedir tarjeta para activarlo). Al rehacer un dibujo se sube con nombre nuevo, la app usa el nuevo y el viejo se borra (o se guarda solo la versión anterior). Orden: subir imágenes a R2 → la app las pide de R2 → probar con Valen → repo nuevo sin imágenes (el actual queda como respaldo). Para el dueño no cambia nada: sigue mandando imágenes por el chat.

**Otras cosas de arquitectura a tener en cuenta (12/12):**
1. **Mismo perfil en dos dispositivos a la vez:** reglas para unir el progreso (sumar lo ganado, quedarse con el nivel más alto, gemas con historial de movimientos) en vez de "el último que guarda pisa al otro".
2. **Versión de los datos:** cada progreso guarda su versión y la app sabe migrar los viejos (como se hizo con Lina/Dani → Lola/Tobi). Un celular con la app vieja en caché no debe romper datos nuevos.
3. **Lo que vale plata se decide en el servidor:** el pase, su vencimiento y los pagos los escribe solo el administrador o una función del servidor (Cloud Functions, plan Blaze), nunca la app del chico. Más App Check contra scripts.
4. **Respaldos:** exportación automática diaria de Firestore y copia de R2; probar una restauración antes de lanzar.
5. **Control de gastos:** presupuesto con alertas en Firebase y Cloudflare; topes por usuario en lo que cueste por uso.
6. **IA (charla con la mascota, si se suma):** es lo único que cuesta por cada uso. Siempre a través de un servidor propio con la clave (nunca en la app), con tope de mensajes por chico y por día; cuenta propia de Zokio, nunca la de MOX.
7. **Errores de los clientes:** registro propio de errores (resumido, sin datos personales) para enterarse antes que las familias; la auditoría de 48 h corre antes de cada "publicalo" al canal estable.
8. **Privacidad de chicos:** mínimos datos (apodo, sin email ni fotos del chico), borrar la cuenta y todo su progreso a pedido, ley argentina 25.326 y COPPA si hay familias de EE. UU.
9. **Voz:** hoy depende de la voz de cada dispositivo (distinta en cada celular); a futuro, audios grabados en R2 para las palabras (ya en la cola).
10. **Tiendas de apps (si se publica en Google Play):** políticas para apps de chicos (programa Familias): nada de SDKs de publicidad ni analítica de terceros.
11. **No quedar atado:** poder exportar todos los datos de Firestore y las imágenes de R2 a otro proveedor si algún día conviene.

**Costo al crecer (pagar para subir límites, estimado 12/12):** por chico activo por mes ≈ Firestore USD 0,002–0,005 + imágenes USD 0 (R2 sin costo de tráfico) + Cloud Functions casi 0 = **menos de 1 centavo de dólar** contra un pase de USD 10. Ejemplo: 10.000 chicos pagando ≈ USD 20–50/mes de infraestructura. Lo que sí pesa: comisión de cobro (Ualá Bis / Lemon Squeezy) y, si se suma, la IA. Conclusión: con usuarios pagando, pagar para subir límites no es problema; lo importante es tener tope de gasto y alertas para que no haya sorpresas.

## 🏷️ Nombre de la marca (investigación 11/12/2026, con Claude in Chrome — filtro previo, no dictamen legal)
- **YUPIKO descartado**: YUPI concedida en 9/41/42 (apps) + IUPI (Editorial Estrada y otras) en 9/41; yupiko.com y @yupiko ocupados.
- Tandas probadas: 30 nombres (ningún verde; Zumiko/Kiwalu amarillos pero difíciles de recordar), Zorry (Sorry! de Hasbro / Zorro), ZOKI (ROJO por DOKI de Discovery en 9/41/28).
- **Candidato principal: ZOKIO** (AMARILLO): nada igual en el INPI; parecidos a mirar: TOKYO (9 y 41, marca débil por ser ciudad) y DOKI (menor que con Zoki). Libres: zokio.com.ar, zokio.app, zokioapp.com, @zokioapp en Instagram/TikTok/YouTube. zokio.com en venta (US$4.699, no hace falta). En Argentina suena "socio" → eslogan "tu socio para aprender inglés".
- Pendiente (dueño): prueba de recuerdo con Valen, reservar dominios y @zokioapp, consulta con agente de PI (ZOKIO vs TOKYO en 9/41), búsqueda fonética INPI y presentar en 9, 41 y 42 (~$129.000). Informe de ZORU pendiente (riesgo Zoro de One Piece / Zorro).
- 🛡️ Dominios (11/12): existen revendedores de dominios ("domaineros"; ej. zokio.com en venta a US$4.699). Registrar YA zokio.com.ar + zokio.app (+ variantes baratas: zoquio.com.ar, sokio.com.ar, zokioapp.com) con renovación automática y 2FA; buscar dominios solo en nic.ar o registradores grandes. Con la marca registrada en el INPI se puede reclamar un dominio tomado de mala fe (UDRP para .com/.app, procedimiento de NIC Argentina para .com.ar).
- ✅ HECHO: renombrar Yupiko → Zokio en la app de Valen (título, portada, diplomas cert.js, manifest, reporte a padres) y después en la landing.

## 🔁 Plan de retención a largo plazo (acordado con el dueño el 11/12/2026)

Idea central: **la app crece con el chico**. Riesgos detectados: 1) se acaba el contenido (39 mundos / B1 = 1.600 palabras; Valen llega al mundo 17 en ~3 semanas, un chico con pase sin límite puede terminar en 2–3 meses); 2) los juegos y personajes aburren; 3) a los 10–12 años lo "tierno" parece de bebé; 4) las gemas pierden fuerza con el tiempo (sobrejustificación: al año sostienen la competencia, lo propio y lo social — Deci & Ryan); 5) hoy no hay nada social; 6) paga el padre: tiene que VER que aprende.

1. **Temporadas de 3 meses** (coinciden con el pase de 3 meses): cada una trae una cadena de ~6 mundos nuevos con historia, mascota de temporada, un juego nuevo de la Sala y su evento (Navidad, Día del Niño, vacaciones). Calendario fijo planificado con anticipación. **La primera temporada lista para el lanzamiento.** Vigilar la "pista" de contenido: si a un chico que juega mucho le quedan <2 meses, la temporada siguiente es lo urgente.
2. **Rotar juegos, no acumularlos**: los juegos de la Sala "se van de vacaciones" y vuelven con algo nuevo (pista, poder, modo).
3. **El zorro crece con el chico**: zorrito (Starter) → explorador (A1) → aventurero (A2) → capitán (B1). Al llegar a A2, **"modo grande"** opcional (lo elige el chico): colores más sobrios, menos dibujito, otro tono en los textos.
4. **El inglés sube de categoría**: historias por capítulos (uno por semana), diario en inglés, misiones de la vida real ("decile 3 palabras a tu familia"), charla libre con la mascota con IA (cuenta propia de Zokio, nunca la de MOX). **Alinear niveles con Cambridge Young Learners (Starters / Movers / Flyers)**: motivo fuerte para que el padre renueve.
5. **Social seguro (nunca chat libre)**: ligas semanales con código de curso o de familia (se conecta con el plan docente), intercambio de figuritas con código, eventos de comunidad ("entre todos alimentamos al planeta de Nebulyx"), mensajes armados en inglés ("Great job!").
6. **Lo que crea es suyo** (efecto IKEA): la Isla crece a pueblo, visitar la Isla de un amigo, galería de historietas.
7. **El padre ve el progreso**: informe mensual "en lo que va del año" (palabras, nivel, comparación con el mes anterior) + diploma impreso.

Orden: temporadas → paso del plan de la versión paga (1ª temporada al lanzar); zorro que crece + modo grande → cerca de tener clientes; ligas y eventos de comunidad → después del lanzamiento, cuando haya chicos suficientes.

### 📊 Medir y escuchar (pedido del dueño 11/12/2026)
- **Métricas de uso anónimas** (Etapa 2–3, con el Firebase propio de Zokio; nunca el de MOX): eventos por perfil SIN datos personales (id al azar, edad aproximada, país): sesiones y días por semana, paradas y juegos usados, dónde abandonan (en qué pantalla/parada se cierra la app), errores por palabra/juego, uso de mascotas/Isla/Sala/Arena, retención día 1 / 7 / 30, renovación de pases. Tablero solo para el dueño en el panel de administrador (paso 11). Preferible guardar eventos propios en Firestore (resumidos por día) antes que SDKs de publicidad/analytics de terceros (políticas de Google Play para apps infantiles). Avisarlo en la política de privacidad (paso 13).
- **Buzón "Escribinos" en el panel de padres** (detrás del PIN, nunca accesible para el chico): tipos "Se trabó algo" / "Sugerencia" / "Otro", texto libre y captura opcional; se adjunta solo info técnica (versión, dispositivo, pantalla, perfil) para reproducir el problema. Se guarda en Firestore y le llega aviso al email de Zokio; el dueño responde desde el panel de administrador y la respuesta aparece en el panel de padres. Botón opcional de WhatsApp con un número de Zokio (NO el personal ni el de MOX). Más adelante: encuesta cortita a los 14 días y al renovar ("¿qué es lo que más le gusta?").

## Backlog (ideas que quedaron para más adelante)
- 🔎 **EN COLA (12/12, dueño): "dice SURPRISE y aparece un ENCHUFE"**. Revisado: img/alb/plug.webp es un enchufe (correcto) y "surprise" no tiene figurita (usa 😲). Prueba automática con los 27 juegos de palabras sobre la unidad "Mi Cumpleaños": el enchufe nunca apareció con "surprise". Falta saber en qué juego/pantalla pasó (sospecha: voz atrasada de la pregunta anterior en celular lento, o el "¿Te acordás?" que mezcla palabras de otras unidades). Sumar a la auditoría de 48 h un control de voz vs. dibujo en pantalla (enganchar say() y comparar con la figurita visible) para todos los juegos.

### 📒 Kit impreso "Zokio Nivel 1" para vender en Mercado Libre (EN COLA, dueño 11/12/2026: "lo dejamos para más adelante")
- **Idea:** un kit físico que funcione como canal para conseguir clientes de la app. Incluye:
  - un cuadernillo A4 de 32 páginas abrochado al medio, interior a color en papel de 90 a 120 g y tapa de 250 a 300 g plastificada;
  - 24 flashcards rectangulares, cortadas con guillotina para no pagar troquel;
  - una plancha de stickers;
  - una tarjeta con QR y código para un mes gratis de la app.
- **Índice:**
  - p1: bienvenida y pandilla.
  - p2: "This is me!".
  - p3 a p26: 8 unidades de 3 páginas cada una (vocabulario con pronunciación a la argentina, actividades e historieta), con los mismos temas que la app.
  - p27 y p28: juego tipo oca.
  - p29: repaso.
  - p30: tabla de logros con stickers.
  - p31: diploma.
  - p32: respuestas para los padres.
- **Bosquejo hecho (11/12):** tapa y páginas 1 a 5 (Unit 1 Animals). Se armó en HTML con las imágenes de la app y se exportó a PDF A4 con Playwright, que es la forma de generar el PDF para la imprenta (con 3 mm de sangrado y 300 dpi). El bosquejo no quedó en el repo: se rehace igual.
- **Pendiente para la versión final:**
  - versiones para colorear con línea limpia, pedidas a ChatGPT en planchas;
  - ilustración de tapa en alta resolución;
  - agrandar con IA las ilustraciones chicas;
  - llenar el espacio libre de las páginas.
- **App:** agregar códigos canjeables ("canjear código → 1 mes gratis") y una página de canje. El QR del kit tiene que llevar a esa página y no a la landing de venta.
- **Mercado Libre:**
  - en la publicación no van QR, links ni la web. Se puede poner "incluye acceso a la app Zokio por 1 mes";
  - en el paquete, el QR va solo para activar lo comprado, sin precios ni frases tipo "comprá en la web";
  - consultar por escrito con la ayuda para vendedores antes de imprimir y guardar la respuesta.
- **Orden:**
  1. Valen prueba el bosquejo impreso.
  2. Se arman las 8 unidades.
  3. Se piden presupuestos a imprentas para 50 y para 500 unidades.
  4. Se calcula el margen con la calculadora de Mercado Libre (comisión, cuotas y envío gratis si supera el monto mínimo).
  5. Se hace una primera tirada digital de 50 kits.
- **Marca e impuestos:** sumar las clases 16 (impresos) y 28 (juegos) al registro de ZOKIO. Consultar con el contador cómo afecta al monotributo vender un producto físico.

### 💰 Monetización y cobro (propuestas del 10/12/2026, EN COLA: el dueño las va a decidir más adelante)
- Modelo: 14 días gratis con todo + después **versión gratis limitada** (1 lección por día, primer mundo, la mascota no crece; sin Sala/Arena/diplomas) en vez de cerrar la app. El **pase** destraba todo (sigue siendo "todo incluido, nada para comprar adentro").
- **Pases que se pagan una vez** (sin débito automático): 1 mes / 3 meses / 12 meses; el anual como opción principal (ej. USD 10/mes o USD 60/año). Argentina en pesos y más barato.
- Al terminar la prueba: informe al padre ("aprendió 87 palabras, 9 días seguidos") y el diploma A1 bloqueado.
- Escuelas: gratis en el aula, las familias pagan el pase para casa (modelo Epic!). "Regalá Zokio" y recomendados (1 mes gratis).
- No: publicidad, compras dentro del juego, débito escondido, presionar al chico.
- Cobro afuera: **Lemon Squeezy** (o Paddle) como revendedor (maneja IVA de cada país, claves de licencia que la app valida sin servidor) → **Payoneer** → cuenta en USD en Argentina, Factura E como monotributista (consultar contador). Más adelante, si crece: LLC en EE.UU. + Stripe.
- Región: zona horaria/idioma del navegador para elegir el precio + país al crear la cuenta + el pago lo confirma (Ualá Bis solo acepta medios argentinos). Link "¿Estás fuera de Argentina? Ver precio en USD" y al revés.
- Firebase: el plan gratis aguanta ~500–1.000 chicos activos por día; con pago por uso, ~10.000 chicos/día ≈ USD 10–20/mes (poner tope de gasto).
- **Falta construir la versión paga**: cuentas de padres (Firebase propio), progreso en la nube, varios perfiles, reloj de la prueba, versión gratis limitada, activación del pase y botones de pago. El perfil de la hija del dueño queda siempre con todo.
- **Dos canales (pedido del dueño 10/12)**: la app actual (perfil de la hija) es el canal de PRUEBA; todo lo nuevo sale primero ahí. Cuando el dueño dice "publicalo", esa versión pasa al canal ESTABLE (la app paga de los clientes, otra dirección, idealmente dominio propio). Propuesta técnica: rama `estable` + GitHub Actions que publica `main` en la dirección de prueba y `estable` en la de clientes; publicar = llevar main a estable (y volver atrás si algo falla).
- **Repo privado antes de cobrar** (propuesta 10/12): con el repo público cualquiera copia la app entera y ve ESTADO.md (planes de negocio). Opciones: GitHub Pro (~USD 4/mes) para Pages privado, o publicar desde el repo privado con Cloudflare Pages / Firebase Hosting (gratis). Igual el código que corre en el navegador siempre se puede ver: lo que se protege de verdad va en las reglas de Firebase.
- **Perfiles de la app paga** (propuesta 10/12): cuenta del PADRE (email o Google, Firebase Auth); adentro perfiles de chicos estilo Netflix (apodo + mascota, sin email, sin fotos, sin apellido); progreso en Firestore families/{uid}/profiles/{id}; la familia guarda plan, inicio de la prueba y vencimiento del pase; panel de padres con PIN; escuelas: el docente crea la clase y los chicos entran con código de clase + su mascota. Al primer login, el progreso guardado en el equipo se sube al perfil.
- **Copia y seguridad de pagos** (propuesta 10/12): contra la copia: repo privado + lo valioso detrás del login (pase y progreso en Firebase, contenido premium cargado solo con cuenta) + código minificado + marca Zokio registrada en INPI + términos de uso y pedidos de baja a quien copie. Pagos: nunca tocamos datos de tarjeta (se paga en la página de Ualá Bis); el pase SOLO lo activa el dueño (manual) o una función del servidor que verifica el pago, nunca la app del cliente; reglas de Firestore para que nadie se active el plan a sí mismo; claves de Ualá en secretos de Firebase, nunca en el repo; verificación en dos pasos en Google, GitHub, Firebase y Ualá.
- ✅ HECHO (27/11): tema propio por mundo. Mundos 1-4 (pradera, ciudad, naturaleza, aventura) y del 5 en adelante 12 temas
  que rotan (WTHEMES: playa, polo, espacio, bajo el mar, selva, golosinas, desierto, dinosaurios, hadas, nubes, música, granja; al
  terminar la vuelta se repiten con "II"). Cada uno con colores, camino, decoración y un efecto que flota (pétalos, nieve, burbujas,
  estrellas, notas, nubes; WFX). Fondos de ChatGPT: los 16 hechos (img/world_<id>.jpg, 720 px de ancho, en WIMG; un valor <1 pone un velo blanco más fuerte, ej. music:.3). Los caminos de playa, mar, desierto, polo, nubes y espacio tienen colores con más contraste para que se vean sobre el fondo.
- ✅ HECHO (27/11): uso para las ⭐. Pestaña ⭐ Estrellas en la tienda (también al tocar ⭐ arriba): 10 trofeos por estrellas
  juntadas en total (STAR_GOALS, de 25 a 2000, cada uno regala 💎 al abrirlo; S.sgot), cambio de 20 ⭐ por 1 🔮 una vez por día
  (S.scrys) y 8 accesorios de ropa mágica que solo se compran con estrellas (ACC con st). Gastar estrellas no baja el nivel (S.spent).
- 🔄 EN CURSO: MUCHO más vocabulario (meta: miles). Hoy ~1890 palabras y frases (base + vocab.js con 144 temas, lv 1-5,
  números generados 11-20 → decenas → 21-99 → cientos → miles/millón, ordinales, hora, países, pasado...).
  Mundos 2-4 traen al final 2 temas nuevos cada uno (NEWU[0..5]) + parada 🔁 Repaso del mundo anterior.
  Galaxias (mundo 5+) usan NEWU desde el 7º, 6 temas por galaxia en orden de dificultad (~10 galaxias de contenido nuevo).
  prioW() prioriza palabras no vistas o difíciles (S.hist). Para sumar: agregar temas en vocab.js con b:3 (tanda nueva) y subir ?v=
  en index.html. Las tandas nuevas (b:2+) NO cambian los mundos 2-4 (NEWU[0..5] queda fijo): se mezclan por dificultad desde las
  Galaxias. Tanda 2 (27/11): 24 temas, 222 palabras/frases (playa, bebés animales, formas, casa, estaciones, cuerpo, plaza, bebidas,
  cocinar, arte, moverse, cómo es, tecnología, trabajos, viajes, sentimientos, opuestos, dónde, cuándo, pedir, pasado, planeta, futuro, comparar).
  Tanda 3 (27/11): 24 temas, 206 palabras/frases (mar, insectos, juegos de plaza, mi cuarto, colores, granja, frutas, comidas argentinas,
  baño, instrumentos, emociones, acciones, naturaleza, animales salvajes, deportes, auto, hospital, cielo, verbos útiles, me presento,
  tiempo libre, palabras largas, pasado, contar una historia).
  Tanda 4 (27/11, b:4): 20 temas, 160 palabras/frases (selva argentina, juguetes, jardín, desayuno, disfraces, clima, escuela, mascotas,
  verbos del día, cuentos de hadas, espacio, cosas de la casa, comparar, profesiones, cine, preguntas, palabras de tiempo, pasado, valores, conversación).
  Tanda 5 (28/11, b:5): 23 temas, 243 palabras/frases sin repetir (animales raros, comida rica, parque de diversiones, costura y taller,
  frases del día a día, lugares de la ciudad, negocios del barrio, salud, texturas y sabores, acciones, frases para jugar, cosas que hace
  el cuerpo, más adjetivos, planeta, puntos cardinales, aeropuerto, de viaje, ciencia, sentimientos, pasado 5 y 6, palabras para unir, palabritas útiles).
- 🔄 EN CURSO: FRASES estilo Kumon. Juego 🧩 Frases con 36 patrones (PHR, lv1-5, desde "I like…" hasta "If it rains,
  I will…", "When I grow up I want to be a…", y uno de dos huecos "My best friend likes…, but I like…").
  Pasos: mirar/escuchar → completar → ordenar → cambiar una palabra → escuchar y elegir → frase larga (une dos frases
  con "and", nivel 3+, solo patrones cortos) → decirla con micrófono. Tanda 2 (27/11): +24 patrones (60 en total),
  p. ej. "I have a…", "Where is my…?", "It is time to…", "Let's … together!", "I have never seen a…", "I am happy because…",
  "If I had a…, I would…". Tanda 3: +20 patrones (80 en total): "I want to…", "Please, …", "We are…", "What time is…?",
  "I always … before bed", "Can you help me…?", "When I was little, I…", "My dream is to…", "Yesterday it was…, but today it is…".
  Tanda 4 (28/11): +20 patrones (100 en total): "I hear a…", "Give me the…, please", "I am … now", "Is it a…?", "Don't…!", "Who wants…?",
  "I have to … today", "Have you ever seen a…?", "It smells like…", "I have been … for an hour", "I like … more than …", "You should…",
  "While I was…, it started to rain", "I can't wait to…!".
- 🔄 EN CURSO (pedido 27/11, ya hechos: sopa, adivinanzas, contar, frases, crucigrama, karaoke, tienda, charla, Simón dice, dictado, opuestos, letra que falta, rimas, en orden, mi monstruo, preguntas, bingo, escuchá y elegí, el intruso, de quién es, la mochila): más juegos nuevos para aprender inglés, inspirados en mecánicas de otras apps
  (Lingokids, Duolingo, Studycat, Monkey Junior, etc.), originales, con niveles y rotando en el camino.
  Ideas posibles: sopa de letras, completar la frase, armar oraciones con fichas, crucigrama con dibujos,
  "Simon dice" (seguir órdenes en inglés), adivinanzas con pistas, karaoke de canciones cortas, contar objetos (numbers).
- ✅ HECHO (27/11): Vestir combinable con 34 accesorios (cabeza, cara, cuello y mano), posicionados por amigo y etapa. 27/11: +12 prendas DIBUJADAS en código (SVG en ACC_SVG, svg:1): gorrito de fiesta, tiara, corona de flores, sombrero
  de bruja, gorro de chef, moñito, corbata, pañuelo y el lugar nuevo "Espalda" (capa, alas de hada, de mariposa y de ángel, van detrás del cuerpo).
  Se ven en la casa, el camino, la tienda, el descanso, los cuentos y la Isla (canvas: accImg). Tanda 2 (27/11): mochilas (escuela, estrella, osito, cohete), púas de dino, escudo,
  sombreros pirata/vaquera/vikingo, orejitas de gato y conejo, vincha ninja, parche, antifaz, escoba y espada (dx = cuánto asoman al costado).
  🎭 14 DISFRACES (COSTUMES): conjuntos que se compran juntos con 20% menos y se ponen de una (tienda y pestaña Disfraces del vestidor).
  Tanda 3: sombrero de princesa, casco de bombera, casco de astronauta (big), gorro de Papá Noel, gorro de lana, orejeras, collar de
  perlas, medalla de héroe, cola de sirena + caracol, matafuego, regalo, copo de nieve, bandera. +7 disfraces (Sirena, Princesa, Bombera,
  Astronauta en el espacio, Navidad, Invierno, Abrigadita). Total 84 accesorios y 21 disfraces.
- ✅ HECHO (27/11): Pintá ahora tiene 32 dibujos y 12 colores (suma negro, blanco, gris y celeste). Rotan priorizando los menos vistos.
- ✅ HECHO (27/11): 🎯 Modo desafío de la Isla (nivel 3+): arriba dice una palabra en castellano (con dibujo hasta nivel 4, sin dibujo en
  nivel 5) y la voz la dice en castellano; vienen pares de manzanas (una abajo, otra arriba para saltar) y hay que agarrar la de esa palabra
  en inglés. Acertar suma y dice inglés + castellano; equivocarse no saca vida, muestra cuál era y la marca para repasar.
- Más lecciones y contenido

## Cómo seguir desde Claude Code + GitHub
1. git pull antes de tocar nada
2. commit + push después de cada cambio (nunca push --force)
3. Trabajar SOLO en english-quest; no tocar mox-gestion, mox-comercial, mox-stock
4. Repo público: ninguna clave/token en el código
- ✅ HECHO (27/11): en ¡Hablá! no aparece el narrador (GAME.quiet), porque se mezclaba con el micrófono. Voz: say() espera 150 ms después de cortar
  otra frase (en Android hablar justo después de cancel se perdía) y sayBoth dice el castellano después del inglés. Kart: la consigna dice solo
  la palabra y espera a que termine la palabra anterior en inglés + castellano.
- ✅ HECHO (27/11, idea tipo Buddy.ai): descanso guiado (openBreak). El amigo compañero aparece grande, con su ropa, mueve la boca al hablar,
  parpadea y festeja. Le habla por su nombre en inglés y castellano y va rotando actividades (PLAN): Simon says (botón ¡Listo!), respirar con un círculo,
  cerrar los ojos y contar hasta 5, repetir palabras que ya vio con el micrófono, y datos curiosos (BR_FACTS). Al terminar los 5 minutos: 💎 +5.
- ✅ HECHO (27/11): Sopa de letras más fácil (diagonal desde nivel 4, al revés desde nivel 5, menos palabras) y la lista muestra ícono + inglés +
  castellano; tocar una palabra la dice en inglés y castellano y hace titilar su primera letra como pista. Frases: la frase en castellano a armar va
  grande en un recuadro (ph-goal).
- ✅ HECHO (27/11): ropa bien ubicada en todas las poses: la pose feliz tiene anclas propias (ACC_ANH) y ojos cerrados / boca abierta se
  corrigen con ACC_PF; accPose() reacomoda la ropa cada vez que cambia la imagen. Casa: la comida, esponja, juguete… se ARRASTRAN hasta la
  mascota (tocar solo muestra una pista); la habitación con el globito queda fija arriba al bajar. Palabras en inglés más grandes en
  Ladrillos, Adivinanzas, Ordená, Memotest, Deletreá, ¿Cuántos hay?, lecciones, Globos, Isla y Kart.
- ✅ ARREGLADO (27/11): el descanso se trababa en "Try again": al cortar el micrófono (Ya lo dije ✓), Chrome avisaba tarde "no te escuché" y esa
  frase pisaba la que hacía avanzar. micListen ignora el aviso después de un corte, cada actividad del descanso tiene su turno (actTok) y hay un
  seguro: si nada avanza en 45 s pasa a la siguiente actividad.
- ✅ HECHO (27/11): cuentos sin botón ES: la traducción en castellano se ve siempre debajo del inglés.
- ✅ HECHO (27/11): Kart con 14 pistas: 10 nuevas bloqueadas (Pradera Florida, Bosque de Ardillas, Castillo Aventura, Selva Loca, Carrera Dulce,
  Dunas Doradas, Valle Dino, Bosque de Hadas, Islas del Cielo, Ciudad Musical). Se abren de a una saliendo en el podio en la anterior; los rivales
  van un poquito más rápido en cada una. Fondos img/kart_bg_<id>.jpg recortados del arte de los mundos (parte de arriba, en espejo para repetir).
- ✅ HECHO (27/11): Isla: se puede pisar al cangrejo (cae desde arriba → lo aplasta, rebota, +1 y dice crab / cangrejo); chocarlo de costado sigue
  sacando vida. Corre el amigo que la acompaña en la aventura (sus poses y su ropa); si no tiene dibujo, el zorrito de siempre.
- ✅ HECHO (27/11): ✏️ Crucigrama con dibujos (startCross, en la rotación GROT): grilla armada sola con 4-6 palabras que se cruzan; se toca
  un dibujo y se arma la palabra en inglés con letras (nivel 1-2 muestra la palabra en castellano; desde nivel 3 solo el dibujo y la voz en inglés;
  desde nivel 2 hay 2 letras de más). Botón 💡 pone la letra siguiente. Al completar cada palabra la dice en inglés y castellano.
- ✅ HECHO (27/11): 🎤 Karaoke (startSing, en GROT): 6 canciones tradicionales de dominio público (Twinkle Twinkle, Row Row Row Your Boat,
  Mary Had a Little Lamb, Old MacDonald, The Wheels on the Bus, Happy Birthday). Por cada frase: la voz la dice (escuchá) y después suena la
  melodía con la letra que se ilumina sílaba por sílaba (cantá), con traducción y dibujo; al final se canta la canción entera. Melodías en
  SONGS (nota:tiempos por sílaba), sintetizadas con tone(); sin narrador encima.
- ✅ HECHO (27/11): Panel para padres rediseñado (colores calmos salvia/azul, letra 15-30 px, tarjetas): entrada con teclado propio (sin prompt),
  anillo de avance del mundo, 4 indicadores, "Hoy" (anillo de meta + tiempo vs límite), barras de 14 días con línea de meta, minutos y aciertos
  por día (S.dlog, se guarda desde el 27/11, 60 días), aciertos totales + temas más practicados, palabras para practicar con barra, ajustes en
  botones segmentados.
- ✅ HECHO (27/11): acceso de padres con CLAVE de 4 números (teclado con puntitos), también para "dar más tiempo". En el código solo está la huella
  SHA-256 (PIN_H0), nunca la clave. Se puede cambiar desde el panel (S.pinH, solo en ese teléfono; "Empezar de cero" vuelve a la clave original).
- ✅ HECHO (27/11): Isla con 9 paisajes que rotan cada partida (ISL_SCN, S.islScn): Isla clásica, Selva, Desierto, Nieve, Golosinas, Luna,
  Bosque de hadas, Valle Dino, Ciudad Musical. Fondo = img/kart_bg_<id>.jpg con parallax, piso y líquido de colores propios, y un bichito
  distinto para pisar (snake, scorpion, penguin, snail, alien, ladybug, dinosaur, mouse) que dice su nombre en inglés y castellano.
- ✅ HECHO (27/11): Kart con 16 pistas (+Granja Feliz y Bajo el Mar, bloqueadas en cadena).
- ✅ HECHO (28/11): 4 pilotos nuevos del Kart hechos con ChatGPT (de espaldas, mismo estilo que kart_panda.png): 🐱 Gatita (kart_cat.png, n° 7), 🐧 Pingüino (kart_penguin.png, n° 8), 🦄 Unicornio (kart_unicorn.png, n° 9), 🦖 Dino (kart_dino.png, n° 10). 10 pilotos en total; los rivales salen al azar entre todos.
- ✅ HECHO (27/11): 🦊 Carrera Mágica (run.js, Sala de Juegos, 600 💎, 1 🔮 por partida): corredor 3D de 3 carriles con three.js
  (lib/three.min.js, MIT, guardado local para funcionar offline). Arte ChatGPT en img/run/ (zorrito de espaldas 4 poses, valla, tronco, arco con
  cartel, carrito, estrella, 4 poderes, arco de palabras, horizonte, 4 decorados). Deslizar ←→ carril, ↑ saltar, ↓ agacharse. Puertas de palabras
  cada 7 filas (emoji + voz en inglés → pasar por la puerta con esa palabra, +10 ⭐). Poderes: imán, súper salto, escudo, x2. 3 vidas, velocidad
  sube de a poco. Premio: 💎 = estrellas/5 + 3 por palabra; récord en S.run.best. 27/11 v2: 🛝 rampas 3D de madera (vuelo con
  arco de estrellas), ⚡ plataforma turbo (4,5 s: muy rápido, invencible, solo estrellas, líneas de velocidad) y 🚃 trencitos de vagones 3D
  (con o sin rampa adelante) para correr por arriba; chocarlos de frente saca vida. Modelos hechos con código (ExtrudeGeometry/Box/Cylinder).
  28/11: se elige corredor entre los amigos adoptados en la Casa (RUNNERS/RUNW en run.js, S.run.ch; hoja img/run/<id>_run1, _run2, _jump, _slide).
  Hechos: 🦊 Zorrito, 🐱 Gatita, 🐶 Perrito, 🐰 Conejita, 🐧 Pingüino, 🐼 Panda, 🦄 Unicornio, 🐲 Dragoncito (los 8 amigos).
- ✅ HECHO (27/11): 🏪 La Tienda (startStore, en GROT): ella atiende un negocio (rotan: frutería, panadería, juguetería, librería, ropa, kiosco)
  y los amigos de la Casa le piden cosas en inglés ("Can I have…, please?", "I want…", "I would like…"). Nivel 1 con traducción y voz en
  castellano; nivel 3+ piden cantidades (two apples → tocar 2 veces + "Here you are!"); nivel 4+ estante sin nombres.
- ✅ HECHO (27/11): Karaoke con 11 canciones (+Baa Baa Black Sheep, London Bridge, The Itsy Bitsy Spider, If You're Happy and You Know It,
  Are You Sleeping Brother John).
- ✅ HECHO (27/11): los cuentos con amigos usan SOLO amigos desbloqueados y ya nacidos (storyPick/ownedFriends): si el cuento trae un
  amigo que no tiene, se reemplaza por uno suyo (también en el texto: storyTxt) y aparece en su etapa real; si tiene pocos amigos, le tocan
  cuentos con menos personajes o los clásicos. Así no se arruina la sorpresa de los amigos que faltan.
- ✅ HECHO (27/11): Carrera Mágica cuesta 2000 💎. Golpe sin titilar (sale despedido girando, rebote, temblor de cámara, destello rojo, estrellitas
  de mareo, vibración). Sonidos sintetizados SFX (estrella, poder, puerta, error, golpe, salto, aterrizaje, rampa, turbo, carril). Música suave
  sintetizada (musicStart/musicStop) en los menús del Kart y de la Carrera; se corta al empezar a jugar.
- ✅ HECHO (28/11): 🏁 Garaje del Kart (KCARS): 4 autos de ChatGPT manejados por el Zorrito (Rayo, Tornado, Galaxia, Dorado; img/kcar_*.png),
  cada uno más rápido (sp/ac). Se compran con ⭐ (80/200/400/700) o 💎 (300/700/1300/2200); S.kart.cars. Los rivales siguen siendo los 5 pilotos.
- 🔄 EN CURSO (hechos: Pradera, Playa, Nieve, Golosinas, Selva, Desierto, Espacio, Valle Dino, Bajo el Mar, Bosque de Otoño, Reino del Castillo, Ciudad de Noche; rotan en cada carrera, RSCN en run.js, S.run.scn): más paisajes para la Carrera Mágica con ChatGPT (por paisaje: 1 horizonte panorámico + 1 hoja 2x2 de decorados; el camino y el
  pasto se dibujan por código con los colores del paisaje).
- ✅ HECHO (28/11, buggy.js, Sala 2500 💎): 🏖️ Buggy Splash — antes: EN COLA (pedido 27/11): juego nuevo de carreras de BUGGYS en la playa (estilo de juego de Beach Buggy Racing, pero original: arte, personajes
  y nombre propios). Caminos de arena anchos, 3D con three.js como la Carrera Mágica, rivales, y el buggy tira poderes a los contrincantes
  (por ejemplo burbuja, cáscara de banana, ola, cohete de confeti). Inglés integrado (cajas de poder con palabras). Arte de buggys y pilotos con ChatGPT.
- ✅ HECHO (28/11): Buggy Splash con 9 pistas (BTRK en buggy.js): Playa Splash, Pradera Loca, Pista Helada (derrapa más), Ruta Dulce, Selva Salvaje, Dunas del Oasis, Ruta Galáctica, Valle Dino y Arrecife Mágico; cada una con
  su trazado, colores, horizonte y decorados (reusa el arte de la Carrera Mágica). Se desbloquean saliendo en el podio (S.bug.unl/cup/sel).
- ✅ HECHO (28/11, chat.js): 🗣️ Charla con el amigo compañero (startChat, en GROT y botón en la Casa): 18 preguntas en inglés por nivel con 2-3
  respuestas (tocar o decir con micrófono), el amigo contesta con voz, boca animada y pose feliz. 📅 Desafío del día (openDaily, botón en el
  camino): 3 palabras nuevas por día (ver/escuchar, elegir, decir) → 💎25 ⭐3, racha S.dstreak. 📊 Resumen semanal en el panel de padres
  (días, minutos, palabras nuevas por S.hfirst, aciertos, comparación con la semana anterior, botón Compartir).
- ✅ HECHO (28/11, simon.js): 🙋 Simón dice (startSimon, en GROT): el amigo compañero da órdenes en inglés (36 acciones: touch your nose, clap your hands,
  hop like a frog…) y ella toca la tarjeta. Nivel 1 siempre "Simon says" + castellano; nivel 2+ órdenes trampa (sin "Simon says") → botón
  "🙅 ¡Simón no dijo!"; nivel 3+ sin castellano ni nombres; nivel 4+ dos órdenes seguidas ("… and …") y el texto aparece después de escuchar.
- ✅ HECHO (28/11, dino.js): 🦖 Dino Aventura (Sala, 3000 💎; dino de ChatGPT en img/dino/run1, run2, jump, charge.webp): aventura 3D libre con three.js.
  Isla con colinas, montaña, playa y agua; columnas de piedra que suben a una isla flotante y escalones a una cornisa. Joystick (izquierda) para
  girar/avanzar (cámara siempre atrás: el dino se ve de espaldas), botones saltar ⬆️ y embestir 💥. 💎 gemas 3D (~65), 🥚 5 huevos (al tocarlos
  nace un dino bebé que pregunta una palabra en inglés con 3 opciones), bichitos gruñones (embestirlos o caerles encima; si te tocan: golpe
  sin titilar, 3 ❤️), flecha al huevo más cercano, chapuzón si cae al agua. Con los 5 huevos se abre el 🌀 portal → mundo siguiente.
  5 mundos en cadena (S.dino.unl): Valle Dino, Selva Escondida, Oasis de Arena, Montaña Nevada, Planeta Cristal (reusa horizontes y decorados).
  Arte ChatGPT: bichitos img/dino/e_beetle (Valle, Selva), e_crab (Oasis), e_snowman (Nieve), e_alien (Planeta Cristal) y huevo img/dino/egg.webp (campo foe en DW).
  Los decorados entre la cámara y el dino se vuelven transparentes. (Modelado 3D .glb del dino: descartado por el dueño el 28/11; se queda con el arte de ChatGPT.)
- ✅ REGLA (28/11, pedido del dueño): en cuentos Y juegos solo aparecen amigos de la Casa desbloqueados y ya nacidos (ownedFriends()).
  Aplicado en: cuentos (storyPick), Tienda (clientes), Carrera Mágica (selector de corredor: solo los desbloqueados; las hojas de los demás
  quedan guardadas y aparecen solas al desbloquearlos), Kart (KFRIEND/kOk: Coneja, Panda, Gatita, Pingüino y Unicornio solo si ya son
  amigos, también como rivales) y Buggy Splash (si no tiene Panda/Conejita, corren otro koala/león). Charla y Simón dice usan el amigo compañero.
- ✅ HECHO (28/11, review.js): 🔁 Repaso inteligente. Botón naranja en el camino (debajo del Desafío del día) que aparece con 3+ palabras
  difíciles (S.hist: errores > 0 y aciertos < errores+2). Elige hasta 6 de las más falladas, las muestra para escuchar, y pregunta cada una
  de 2 formas (escuchar→dibujo, dibujo→palabra, inglés→castellano, castellano→inglés; las frases sin dibujo, solo texto). Si erra, la palabra
  vuelve al final. Las que hace perfectas dejan de ser difíciles. Premio 💎50 ⭐2 la primera vez del día, 💎10 las siguientes (S.rev); el botón y el final lo muestran claro.
- ✅ HECHO (28/11): las ⭐ disponibles se ven donde se compra: arriba en la Tienda y la Sala de Juegos (junto a 💎), en el garaje del Kart
  ("Tenés ⭐ X y 💎 Y") y en la ventana de compra del auto ("te faltan N" en cada botón). La Casa y el camino ya las mostraban.
- 🎨 REDISEÑO (pedido 28/11), referencias del dueño en design/: ref_rediseno_principal.webp (Juegos, Casa, Tienda) y ref_rediseno_minijuegos.webp.
  Regla: copiar la referencia TAL CUAL (el dueño rechazó una versión "inspirada").
  ✅ HECHO (28/11): Juegos, Casa y Tienda rediseñadas (clase .rd, bloque CSS "REDISEÑO" al final del <style>; fuentes propias fonts/ EQ Baloo y EQ Nunito).
  Arte ChatGPT: img/ui/cover_*.webp (portadas), img/ui/shop_bg.webp (probador), img/acc/<id>.webp (49 accesorios) y img/acc/cos_<id>.webp (14 disfraces)
  → accIcon()/cosIcon(). Juegos: perfil + barra inferior (Juegos/Casa/Tienda/Colección=álbum). Casa: barras de necesidad dentro de cada
  botón, ❤️ cariño junto a la carita, 👒 Vestir en la habitación, 🎒 en el amigo que acompaña. Tienda: flechas ‹ › eligen qué amigo vestir.
- ✅ HECHO (28/11): sistema de minijuegos (mgSetup en gSetup; CSS "SISTEMA DE MINIJUEGOS"): fondo img/ui/game_bg.webp, barra superior grande,
  barra de progreso automática (gScore "a/b"), zorrito guía img/guide/fox_<wave|think|cheer|point|apple|sad>.webp abajo a la izquierda
  con globo (saluda al empezar, festeja con sGood, se pone triste con sBad, dice las frases de narr). Guía solo en MG_GUIDE (juegos de
  tarjetas); no en Crucigrama/Ordená/Globos/Hablá/Tienda/Simón/Charla porque tapaba controles. (Lección y retoques: hechos el 28/11.)
- (antes EN COLA) rediseño de TODOS los minijuegos con la misma línea (ref_rediseno_minijuegos.webp): fondo de naturaleza/cielo,
  Zorrito guía en cada actividad con globo de diálogo (instrucción en inglés + castellano), tarjetas 3D con volumen, instrucciones grandes,
  verde/rojo + animación al responder, barra de progreso visible arriba. Hacerlo como SISTEMA de diseño global (mismos componentes en todos).
- ✅ HECHO (28/11): menú del inicio según design/ref_rediseno_inicio.webp (CSS "MENÚ DEL INICIO", clase .pt; íconos ChatGPT img/ui/ic_cal|ic_rev|ic_house|ic_pad.webp;
  el calendario muestra el día y mes de hoy). Tienda del camino con puesto img/ui/stall.webp. Minijuegos: 5 fondos rotando (MG_BGS).
- (antes EN COLA) rediseñar el menú de arriba del inicio/camino (contadores ⭐ Nv. Voz 💎, saludo, racha, Desafío, Repaso,
  Casa y Sala) con la misma línea del rediseño. Referencia del dueño: design/ref_rediseno_inicio.webp (copiar tal cual): pastillas blancas
  arriba, Desafío/Repaso como botones gruesos con ícono 3D a la izquierda y la info en una cápsula a la derecha, Casa y Sala con ícono 3D
  grande (casita, joystick amarillo). Íconos 3D: hechos el 28/11.
- ✅ HECHO (28/11): la LECCIÓN con el estilo de los minijuegos (fondo, barra grande, consigna en globo, tarjeta blanca, opciones con volumen,
  zorrito guía y cartel de resultado con el zorrito festejando/triste + dibujo + 🔊). Todos los minijuegos usan el sistema (salvo la Isla,
  que es un juego aparte). Textos sueltos van en recuadro blanco. Memotest con 🐾. Fondos: MG_BGS rota en cada juego; faltan más fondos ChatGPT.
- ✅ HECHO (28/11): pantalla de premio (fondo que rota + tarjeta blanca + Zorrito festejando), panel de padres, elegir voz y vestidor
  (íconos 3D, pestañas grandes) con el estilo nuevo (CSS "PREMIO, PADRES, VOZ Y VESTIDOR").
- ✅ HECHO (28/11, pedido del dueño): en el descanso el castellano se cortaba (el siguiente texto arrancaba antes y cancelaba la voz).
  Ahora talk() espera a que termine el castellano (margen según el largo) y el castellano se dice un poco más rápido (rate 1.12, también en sayBoth).
- ✅ HECHO (28/11): cuentos por dentro con el estilo nuevo (marco blanco en la escena, texto en tarjeta, letra nueva). Toda la app
  queda con el rediseño salvo los videojuegos de la Sala y la Isla (juegos aparte).
- ✅ HECHO (28/11): videojuegos de la Sala con el estilo nuevo por fuera: inicio con portada (.gs-cover, img/ui/cover_*), instrucciones
  en tarjetas, pistas/mundos en fila deslizable, selección de piloto/pista del Kart en tarjetas, paneles de carrera grandes, barra de
  velocidad en el Kart (.kq-dash) y portal de Dino como arco de piedra con 🔒 hasta abrirse.
- ✅ HECHO (28/11): 🏆 Logros y medallas (ach.js): 22 medallas (palabras, rachas, estrellas, mundos, huevos, podios, amigos, accesorios,
  figuritas, repasos, desafíos) con 💎 una vez; aviso solo en el camino; se ven con 🏆 arriba, tocando el perfil en Juegos y en el panel de padres.
- ✅ HECHO (28/11): juegos nuevos en el camino (games2.js): ✍️ Dictado (escuchá y escribí con teclado, 🐢 más lento, pista de letra) y
  ↔️ Opuestos (28 pares). Dino Aventura: bichitos dicen su nombre (beetle, crab, snowman, alien), misión del dino amigo (3 gemas de un
  color = +15 💎) y récord de gemas por mundo. Tanda 6 de vocabulario (17 temas, 127 palabras, b:6) y frases tanda 5 (116 patrones).
  Ladrillos con tablero claro. Voces del narrador: el dueño decidió NO ocultarlas.
- ✅ HECHO (28/11, pedido del dueño): se quitó el botón flotante de sonido 🔊 (muteB); el volumen se maneja con el celular. Las barras de
  arriba ya no reservan lugar para ese botón.
- ✅ HECHO (28/11, pedido del dueño): mascotas proactivas (pets.js, petProactive desde petIdle): cada 13-24 s hablan solas; si una
  necesidad está baja dicen frases de esa necesidad (más urgentes si <18), si todo está bien dicen frases de su personalidad (PET_CHAT por
  amigo, 12 c/u + 10 generales). Rotan como mazo. REGLA: seguir sumando frases a PET_CHAT / NEED_MORE en pets.js.
- ✅ HECHO (28/11, pedido del dueño): precios de los amigos de la Casa: Gatita y Perrito 2000 💎, Conejita, Pingüino y Panda 2500 💎,
  Unicornio y Dragoncito 3000 💎.
- ✅ HECHO (28/11, pedido del dueño): Kart no da gemas (su premio son pistas nuevas) y ahora la pista siguiente se destraba SOLO saliendo 1°
  (antes 1°, 2° o 3°). Las pistas ya destrabadas se conservan.
- ✅ REGLA (28/11, pedido del dueño): los juegos de la Sala (Kart, Carrera Mágica, Buggy Splash, Dino Aventura) NO dan gemas: las gemas se
  ganan estudiando y sirven para comprar esos juegos. Su premio es avanzar (pistas, mundos, récords). No agregar gemas a juegos de la Sala.
- ✅ HECHO (28/11): recomendaciones del informe de balance (balance.js): 🎯 meta de ahorro en el inicio (S.saveGoal, barra y días que faltan),
  lecciones dan 10/15/20 💎 (antes 5/10/15) con mensaje de esfuerzo si no fue perfecta, 🛡️ comodín de racha (1 día de perdón por semana,
  S.freezeWk), 🗓️ premio semanal 💎100 por 5 días practicados (S.wkBonus), medallas de a una por visita y con texto de lo aprendido.
- (28/11, pedido del dueño) se QUITÓ del inicio la tarjeta de meta de ahorro (sobrecargaba el home). El código sigue en balance.js sin usarse.
- ✅ HECHO (28/11, pedido del dueño): el Repaso ya no es botón del inicio: es una parada del camino ('rev', 🔁) en todos los mundos (cerca
  del final, antes del Memotest; en el mundo 1 antes del último cofre). Usa las palabras difíciles y completa con las del mundo si hay pocas.
- ✅ ARREGLADO (28/11): la app se reiniciaba sola (al alimentar en la Casa) por la auto-actualización: recargaba también en Casa/Sala
  y al cambiar el service worker en cualquier pantalla. Ahora recarga SOLO en inicio o camino y sin ventanas abiertas.
- ✅ HECHO (28/11, pedido del dueño): frases del descanso en brk.js (saludos, ánimo, respiración, ojos, pedir palabra, 30 datos curiosos,
  asombro), rotan como mazo (S.brdeck). REGLA: seguir sumando frases nuevas en brk.js constantemente.
- ✅ HECHO (28/11, pedido del dueño): las mascotas hablan según su nivel (petLv: mundo 1 → 1, mundos 2-3 → 2, mundo 4+ → 3), suman frases
  más largas por nivel (CHAT_LV, PET_CHAT2) y ~30% de las veces usan palabras que ella YA aprendió (S.hist) con plantillas por nivel (WORD_T).
  REGLA: seguir sumando frases en pets.js.
- ✅ HECHO (28/11): panel de padres con tarjeta "🗣️ Charla con su mascota" (S.chatSt: charlas por día, total, respuestas en voz alta vs tocadas,
  última charla). Se cuenta desde el 28/11.
- ✅ HECHO (28/11, pedido del dueño): en el descanso el amigo charla con ella (paso chat en PLAN, preguntas CHATQ de chat.js, tocar o
  micrófono); cuenta en la tarjeta del panel de padres. (El dueño decidió no hacer el seguimiento en el panel: queda solo como dato disponible.)
- ✅ HECHO (28/11, pedido del dueño): medallas simplificadas a 13, solo de estudio (palabras, rachas, estrellas, mundos, repasos,
  desafíos); se quitaron las de juegos de la Sala (huevos, podios, Buggy, Carrera) y las de compras. Tarjetas: ícono + nombre + barrita.
- ✅ HECHO (28/11, pedido del dueño): jerarquía visual única en minijuegos y lección (CSS "JERARQUÍA VISUAL"): instrucción = cinta violeta,
  inglés = tarjeta blanca grande azul, castellano = texto chico celeste en itálica (sin bandera), respuestas = botones con borde y sombra de color.
- ✅ HECHO (28/11, pedido del dueño): la mascota compañera invita a charlar en la Casa ("Do you want to talk with me?") con botón
  "💬 ¡Sí, charlemos!" que dura 15 s (cada ~1,5 min si hoy no charló, cada ~4 min si ya charló). Panel: invitaciones aceptadas (S.chatInv/chatInvA).
- ✅ HECHO (28/11): 📅 desafíos semanales (ach.js, lista WCH): 3 por semana elegidos según la semana, se renuevan cada lunes,
  💎30 cada uno; se ven arriba en 🏆 Mis medallas. Las medallas NO se resetean nunca (solo "Empezar de cero").
- ✅ HECHO (28/11): la invitación a charlar de la mascota ahora es un ícono 💬 chico a la derecha y solo aparece si pasaron 24 hs sin charlar (S.chatSt.lastT).
- ✅ HECHO (28/11): 3 juegos nuevos en games3.js, rotan en el camino (GROT: 'miss','rhyme','seq'):
  🔡 ¿Qué letra? (dibujo + palabra con hueco, 2 huecos desde nivel 4), 🎵 Rimas (24 grupos en RHY), 🕐 En orden (16 secuencias en SEQ:
  rutinas, ciclos de vida, recetas, un cuento). Para sumar: agregar grupos en RHY o secuencias en SEQ.
- ✅ HECHO (28/11): vocabulario Tanda 7 (b:7): 22 temas, 196 palabras/frases sin repetir (cocina, aves, animales del mundo, partes de
  animales, escuela, bajo el agua, castillos, granja, panadería, campamento, arte, verbos de la casa y del corazón, frases del parque,
  adverbios, inventos, cuidar la naturaleza, frases para comprar y de emergencia, pasado 7, futuro, palabras largas). Total ~2090.
- ✅ HECHO (28/11): Frases estilo Kumon Tanda 5: +20 patrones (136 en total), p. ej. "I drink…", "I am afraid of…", "Did you … yesterday?",
  "If I were a…, I would…", "I would rather … than …", "The best thing about … is …".
- ✅ HECHO (28/11): tanda 2 de frases de mascotas (pets.js: +6 por amigo, +8 generales, +6 por nivel) y del descanso (brk.js: +10 datos
  curiosos y más saludos, elogios, respiraciones y despedidas).
- ✅ HECHO (28/11): 🧊 galaxias congeladas (galPlan en index.html): cada galaxia que ella alcanza guarda sus temas en S.gal. Las tandas
  nuevas de vocabulario se reparten solo desde la galaxia siguiente a la actual, así nunca cambia lo que ya vio ni se saltea palabras.
- ✅ HECHO (28/11): 3 fondos nuevos de minijuegos de ChatGPT (espacio, bajo el mar, ciudad): img/ui/game_bg_space|sea|city.webp; MG_BGS rota 8 fondos.
- ✅ HECHO (28/11): 3 paisajes nuevos de ChatGPT para la Carrera Mágica y el Buggy Splash: 🍂 Bosque de Otoño (au_*), 🏰 Reino del
  Castillo (ca_*), 🌃 Ciudad de Noche (nt_*). Fondos img/run/bg_autumn|castle|night.jpg. La Carrera rota 12 paisajes y el Buggy tiene 12 pistas.
- ✅ HECHO (28/11): 3 juegos nuevos en games4.js (GROT: 'mon','qa','bingo'): 👾 Mi monstruo (sigue instrucciones en inglés y arma un
  monstruo SVG: color, ojos, patas, nariz, cuernos, brazos, boca), 💬 Preguntas (el zorrito pregunta y ella elige la respuesta; 28 en QA,
  nivel 1-5) y 🎱 Bingo (escucha y marca en su cartón 3x3, 4x4 desde nivel 3; líneas = ¡Bingo!).
- ✅ HECHO (28/11): vocabulario Tanda 8 (b:8): 21 temas, ~160 palabras/frases sin repetir (casa, ropa, premios, oficios, la calle, lugares,
  monstruos simpáticos, útiles, paisajes, verbos de la escuela y el deporte, frases para jugar y de la mesa, sabores, en el médico,
  conectores, pasado 8, opinar, emociones, insectos, espacio). Total ~2250. Frases Kumon Tanda 6: +20 patrones (156 en total).
  Frases de mascotas y descanso: tanda 3 (+4 por amigo, +6 generales, +4 por nivel, +8 datos curiosos).

- ✅ HECHO (28/11, pedido del dueño): ✨ respuesta libre en la charla con la mascota (juego Charla y charla del descanso). Además de las
  opciones hay un botón "✨ Otra respuesta": abre el micrófono y acepta una respuesta propia si está bien dicha en inglés (si las opciones
  empiezan igual, p. ej. "I am…", tiene que empezar así y agregar algo; si no, frase de 2+ palabras con palabras básicas del inglés).
  El micrófono también la acepta sin tocar el botón. La mascota le contesta con una reacción. En el panel de padres: "respuestas propias".
  (chat.js: chatMic, chatFreeBtn, freeOK; micListen acepta target=null para escucha libre).
  Probado por el dueño con el micrófono real del celular (28/11): anda bien.
- ✅ HECHO (28/11, pedido del dueño): panel de padres → "☕ Descanso de 5 min cada": 10, 15, 20, 25, 30, 40, 45, 60 min o "Sin descanso"
  (S.sessMin=0: no aparece el descanso, ni por tiempo ni por cansancio).
- ✅ HECHO (28/11, pedido del dueño): 🛒 comida de las mascotas (food.js). En "Comer": 4 comidas gratis (manzana, banana, zanahoria, leche)
  + la DESPENSA con lo comprado (S.home.pantry) + botón "🛒 Comprar más comida" que abre el ALMACÉN: 32 comidas en paquetes de 3, con ⭐.
  Cada amigo tiene FAVORITAS como en la vida real (pingüino: pescado, camarón, calamar; gatita: pescado, atún, pollo; perrito: hueso,
  carne, pollo; conejita: lechuga, trébol, pasto; panda: bambú, miel, batata; zorrito: arándanos, huevo, uvas, pollo; unicornio: flores,
  cupcake, terrón de azúcar, pasto; dragoncito: ají picante, malvavisco, carne). Las favoritas llenan más (+25) y dan más cariño (+10).
- ✅ HECHO (28/11): panel de padres → tarjeta "Versión de la app" (APP_VER en index.html, subirla en cada publicación importante) con botón
  "🔄 Buscar actualización": borra la caché y el service worker y recarga (no toca el avance guardado).
- ✅ HECHO (28/11, pedido del dueño): 🎈 Globos más fácil (6-12 globos para ganar, 5 vidas, más lentos, el globo buscado sale más
  seguido). Arriba se ve el dibujo + la palabra en inglés (y en castellano en nivel 1-2), así no depende de la voz. Si pierde, igual gana 💎 5.
- ✅ HECHO (28/11, pedido del dueño): el guía de las lecciones y minijuegos es su COMPAÑERO DE VIAJE (buddyId), no siempre el zorrito.
  guideImg(pose): si es el zorrito usa img/guide/fox_*; si es otro amigo usa sus poses (open = hablando, happy = festejando,
  closed = "¡casi!", idle = mirando).
- ✅ HECHO (28/11, pedido del dueño): 🧱 Ladrillos salió del camino (Mundo 1 → Globos, Monstruo y Deletreá; Desafío final → Monstruo;
  ya no está en GROT) y pasó a la SALA DE JUEGOS como "Ladrillos Mágicos" (CARTS id 'bricks', 800 💎). Cada partida usa 1 🔮, no da
  gemas y sube de nivel al ganar (S.brk={lv,best}; cada 5 niveles es un nivel "jefe"). Usa palabras de los temas ya vistos.
  ✅ (28/11) Rehecho como juego propio en bricks.js, ver abajo. Portada: arte de ChatGPT (img/ui/cover_bricks_v2.webp; se renombró para que los celulares no muestren la vieja guardada), también arriba de la pantalla previa del juego.
- ✅ HECHO (28/11, pedido del dueño): 🦊 Carrera Mágica con más variedad de obstáculos (run.js): 🐦 bicho volando bajo (agacharse; cambia
  según el paisaje: abeja, murciélago, loro, platillo, dragón…), 🪨 roca que viene rodando (saltar; bola de nieve en la nieve, chicle en
  golosinas), 🕳️ charco/pozo (saltar), 🛒 carrito que se cambia de carril, combo saltar+agacharse y zigzag de tres filas.
- ✅ HECHO (28/11, pedido del dueño): 🧱 Ladrillos Mágicos nuevo (bricks.js). Niveles sin fin: empieza fácil y sube de a poco (más filas
  y columnas, 12 formas de ladrillos, ladrillos duros x2 y x3, de metal desde el 10, fila que se mueve cada 5 niveles, pelota más rápida).
  Fondo OSCURO animado que cambia con cada nivel (8 temáticas: espacio, océano, bosque de noche, volcán, ciudad neón, aurora, golosinas
  de noche, castillo encantado). 8 PODERES (más pelotas, paleta larga, bola de fuego, rayos, cámara lenta, escudo, imán, bomba): caen de
  algunos ladrillos (atraparlos) o se compran con 💎 en la pantalla previa y se usan con los botones de abajo (S.brk.inv).
- ✅ HECHO (28/11, pedido del dueño): 🧱 Ladrillos Mágicos con el estilo de las referencias (design/ref_ladrillos_1|2.webp): ladrillos
  "gomita" LARGOS (4 por fila, 5 desde el nivel 8) con un color por fila y la palabra en blanco, pelota blanca con estela azul, paleta
  cápsula (puntas amarillas + vidrio), corazones y 3 estrellas de progreso arriba, barra de poderes con botones redondos.
  Fondos: si existe img/bricks/bg_<tema>.webp (de ChatGPT) se usa esa imagen; si no, el fondo dibujado.
  ✅ (28/11) Los 8 fondos de ChatGPT listos (img/bricks/bg_<id>.webp, 720 px de ancho): space, ocean, forest, volcano, neon, aurora, candy, castle.
- ✅ HECHO (28/11, pedido del dueño): "Ladrillos Mágicos" se llama ahora 🧱 BRICK BREAKER (el nombre anterior se leía cortado), cuesta
  3500 💎 y tiene portada nueva (img/ui/cover_bricks.webp, dibujada en código con el estilo de la referencia: ladrillos gomita con
  palabras, pelota con estela rompiendo uno, paleta cápsula, planeta y luna).
- ✅ HECHO (28/11, pedido del dueño): Brick Breaker con MUCHOS ladrillos chiquitos (12 por fila y suben hasta 15; 5 filas y suben hasta 14),
  SIN palabras escritas. El inglés entra con LETRAS DORADAS: arriba aparece un dibujo con casilleros (🏃 _ _ _), algunos ladrillos dorados
  tienen una letra; al romperlos cae la letra y hay que atraparla con la paleta. Al completar la palabra la voz la dice (inglés + castellano),
  gana un poder de regalo y aparece la siguiente (1 a 4 palabras por nivel). Si una letra se cae, aparece en otro ladrillo. Al final del
  nivel se muestran las palabras armadas (se pueden tocar para escucharlas).
- ✅ HECHO (28/11, pedido del dueño): 💍 Carrera Mágica con ANILLOS DORADOS en vez de estrellitas (se confundían con las ⭐ de la app;
  img/run/ring.webp). Las ⭐ viejas de la carrera pasaron a anillos. TIENDA DE ANILLOS en la pantalla de inicio de la carrera
  (openRingShop en run.js): PAISAJES (4 gratis: Pradera, Playa, Nieve, Golosinas; el resto se desbloquea de 150 a 500 anillos; se puede
  elegir uno o "Sorpresa" que rota entre los desbloqueados), ESTELAS (brillitos, corazones, flores, burbujas, arcoíris, fuego) y GORROS
  para el corredor (moño, gorra, flor, galera, corona). S.run = {rings, scnOwn, sel, items, trail, hat}.
- ✅ HECHO (28/11, pedido del dueño): Brick Breaker con NIVELES DIBUJO (ART en bricks.js): en los niveles impares desde el 3 los ladrillos
  forman un dibujo de pixel art: corazón, marcianito, hongo, estrella, carita, casita, árbol, pez, gatito, cohete, corona, mariposa,
  muñeco de nieve, helado, fantasmita, sandía, arcoíris y dinosaurio (18; después se repiten con más dificultad). En los pares siguen las
  12 formas. En la pantalla previa hay un SELECTOR DE NIVELES para volver a jugar cualquiera ya ganado.
- ✅ HECHO (28/11, pedido del dueño): en Brick Breaker el fondo ya no compite con el juego: se atenúa al cargar (menos saturación,
  más oscuro y un velo más oscuro detrás de los ladrillos). Se ajusta con DIM en bricks.js (0,42 hoy; más alto = más oscuro).
- ✅ HECHO (28/11, pedido del dueño: opción C + amigos nuevos para comprar): al graduarse un amigo ya NO se regalan los de la tienda.
  Llega un bebé EXCLUSIVO (ex:1, no se compra: 🐨 Koala, 🦁 Leoncito, 🐢 Tortuguita, 🐦 Buhito); si ya los tiene todos, llega el hijito
  de la misma especie. Amigos nuevos PARA COMPRAR: 🐹 Hámster 2000, 🐸 Ranita 2000, 🐵 Monito 2500, 🐯 Tigrecito 3000 (NEW_FRIENDS en
  index.html). Cada uno aparece en la app recién cuando tiene sus 3 etapas dibujadas (POSE_SETS).
  ✅ (28/11) LOS 8 AMIGOS NUEVOS COMPLETOS. Formato recomendado para próximos: UNA imagen vertical 3x4 (filas = etapas) pidiendo
  diferencias de tamaño muy marcadas entre etapas (ver prompt del tigre); se recorta con scratchpad sheetN.py (filas, columnas, nohole). Orden: koala, lion, turtle, owl,
  hamster, frog, monkey, tiger. Hechos: koala (comida favorita: eucalipto y pera), lion (pollo y carne), turtle (lechuga y frutilla), owl (arándanos y choclo). Los 4 exclusivos completos. hamster (semillas de girasol y brócoli), frog (moscas ricas y gusanito), tiger (pescado y carne), elephant 2500 (sandía y maníes), giraffe 3000 (lechuga y hojitas de árbol), seal 3500 (pescado y calamar), monkey (uvas y coco; hecho con UNA imagen de 3 etapas, recortada con sheetN.py). Archivos: img/pet/<id>_<etapa>_{idle,closed,open,happy}.webp.
- ✅ HECHO (28/11, pedido del dueño): Carrera Mágica: los 12 paisajes que ya conocía son GRATIS otra vez (solo se cobrarán con anillos
  los paisajes nuevos que se agreguen, en RING_SCN); se devolvieron los anillos de los que había pagado.
- ✅ HECHO (28/11): frases propias para los 11 amigos nuevos (pets.js: 8 por amigo + 2 largas de nivel 2+). Vocabulario Tanda 9 (b:9):
  14 temas, ~126 palabras/frases (animales de Australia y la sabana, frutos secos, baño, parque acuático, emociones de mis amigos, partes
  de las plantas, profesiones del futuro, clima, frases del viaje, verbos de la naturaleza, juegos de afuera, pasado 10, conectores para
  historias). Frases Kumon Tanda 7: +20 patrones (176 en total). 2 juegos nuevos en games5.js (GROT 'lcount','odd'): 👂 Escuchá y elegí
  ("three apples": elegir la tarjeta con la cantidad y el objeto correctos) y 🕵️ El intruso (14 grupos en GRP; dice el grupo en inglés).

- ✅ HECHO (28/11): corredores de la Carrera Mágica para los amigos nuevos (hoja 6x4 de ChatGPT, recortada con scratchpad sheetRun.py):
  koala, lion, turtle, owl, hamster, frog (img/run/<id>_{run1,run2,jump,slide}.webp; RUNNERS/RUNW en run.js).
  ✅ 2ª hoja también: monkey, tiger, elephant, giraffe, seal. Todos los amigos pueden correr.
- ❌ DESHECHO (28/11): la compra de corredores con anillos rompía la regla del dueño (solo aparecen los amigos desbloqueados en la Casa).
  Corren solo los amigos de la Casa; se devolvieron los anillos gastados en corredores. Los anillos son para gorros, estelas y paisajes nuevos.
- ✅ HECHO (28/11, pedido del dueño): tienda de anillos de la Carrera con VISTA PREVIA: al tocar un gorro o una estela que no tiene, se lo
  prueba en el corredor elegido (arriba de la tienda) y recién ahí aparece "Comprar · N anillos" o "Sacar".
- ✅ HECHO (28/11, pedido del dueño): Tienda → pestaña ⭐ Estrellas con VISTA PREVIA (el amigo se prueba la ropa mágica antes de comprarla,
  con flechas para cambiar de amigo). Precios en GEMAS de la tienda: la QUINTA PARTE del original (ACC.forEach en index.html: p/5; los disfraces bajan solos).
- ✅ HECHO (28/11, pedido del dueño): en celulares bajitos el cartel de fin de juego (s-reward) tapaba el botón "Volver": ahora se achica
  (@media max-height 760/620) y los botones siempre se ven.
- ✅ HECHO (28/11): el límite de tiempo por día solo cuenta tiempo ACTIVO: si nadie toca la pantalla por 2 minutos, deja de contar
  (LAST_ACT en index.html). Antes contaba todo el tiempo con la app abierta y visible (salvo inicio, descanso, dormir y padres).
- ✅ HECHO (28/11, pedido del dueño): revisión DIBUJO = PALABRA de las ~2000 palabras (picfix.js). 6 emojis corregidos (open 🔓, closed 🔒,
  stars ⭐, electricity ⚡, hero 🦸, bubble bath 🛁) y ~780 palabras marcadas sin buen dibujo (abstractas, verbos, tiempo, preguntas,
  look-alikes como mole/eel/stingray, emojis nuevos que no se ven en celulares viejos). Esas palabras no se usan en juegos de solo dibujo
  (Escuchá, Globos, Memoria, Monstruo, ¿Sí o no?, Bingo, Letra que falta, Repaso, lecciones tipo dibujo/escuchá); si un tema no tiene
  dibujos suficientes, se muestra el dibujo CON la palabra escrita. "Escuchá y elegí" usa una lista propia de 40 objetos contables.
- ✅ HECHO (28/11, pedido del dueño): Memotest: dibujos más grandes (46/38 px), palabras más legibles (Baloo 26/22 px, color oscuro),
  cartas abiertas blancas y las ACERTADAS quedan verde muy clarito (antes seguían lilas). El guía de los minijuegos se puede ARRASTRAR
  con el dedo (se recuerda la posición en localStorage eqGuideOff; si queda a la derecha, el globito sale a la izquierda).
- ✅ HECHO (28/11, pedido del dueño): +27 accesorios en la tienda de anillos de la Carrera (RUN_ITEMS en run.js): 9 estelas nuevas,
  9 gorros nuevos y la pestaña nueva 🎒 ESPALDA (mochila, globo, barrilete, escudo, mariposa, cohete, banderita, osito, guitarra), que se
  ve en la espalda del corredor mientras corre. Todos con vista previa antes de comprar.
- ✅ HECHO (28/11, pedido del dueño, opción A): RESFRÍO ASEGURADO una vez en la vida de cada mascota (petTick en index.html: p.coldAt,
  p.cold). Aunque esté bien cuidada, en la etapa chiquita o grande se resfría una vez (entre 1 y 4 días después de llegar a esa etapa).
  Si se iba a graduar sin haberse resfriado, se resfría antes de poder graduarse. Se cura con un remedio 💊. Después solo se enferma si la descuidan.
- ✅ HECHO (28/11, pedido del dueño): números largos (1.000.000) en tarjetas de dibujo: la letra se achica sola para que entren completos
  (MutationObserver en index.html, sirve para todos los juegos) y la grilla de 3 columnas ya no se sale de la pantalla.
- ✅ HECHO (28/11, pedido del dueño): Memotest: cartas cerradas en lila CLARITO con borde blanco y huellitas violeta oscuro (buen contraste).
- ✅ HECHO (28/11): Vocabulario Tanda 10 (b:10): 12 temas, ~85 palabras/frases (animales del bosque, cocina, ropa de invierno, cuidado de
  mascotas, museo, inventos divertidos, disculparse, universo, pedir ayuda, personalidad, pasado 11, futuro 2). Frases Kumon Tanda 8: +20
  (196 en total). Frases de mascotas y descanso: tanda 4 (+8 datos curiosos). 2 juegos nuevos en games6.js (GROT 'animq','bag'):
  🐾 ¿De quién es? (sonidos y características de animales; AVOID evita dos respuestas válidas) y 🎒 La mochila (escuchar una lista y tocar esas cosas).

- ✅ HECHO (28/11, pedido del dueño): las mascotas rotan más las frases cortas: +~90 frases cortas en comer, jugar, bañar, dormir, mimos y
  necesidades (pets.js morePetLines) y el mazo casi no repite (repetir una ya dicha bajó de 18% a 5%, y solo después de 8 frases distintas).
- ✅ HECHO (28/11, pedido del dueño): 🎵 música instrumental infantil en el inicio/camino (homemusic.js, Web Audio, sin archivos):
  una canción DISTINTA por mundo (progresión, escala, tono, tempo, instrumentos, estilo vals/marcha/canción de cuna/saltarina/arpegio y
  melodía AABA generada con la semilla del mundo). Suena bajita solo en el camino, arranca al primer toque. Panel de padres: "🎵 Música
  del inicio" Prendida/Apagada (S.hmOff).
- ✅ HECHO (29/11, pedido del dueño): 3 paisajes NUEVOS para la Carrera que se compran con anillos (RING_SCN): 🌋 Isla Volcán 300,
  🍄 Bosque de Hongos 400, ☁️ Reino de las Nubes 500. Hechos con UNA sola imagen de ChatGPT (3 tiras de fondo + 12 decorados): las tiras
  salieron nítidas (se guardan como webp con el cielo transparente arriba para fundirse con el cielo del juego). Decorados vo_*, mu_*, cl_*.
- 🕹️ Sala de Juegos con música propia estilo videojuego retro (chiptune, onda cuadrada + arpegios + bombo 8-bit) a volumen máximo; se apaga al entrar a un juego y con el mismo interruptor de padres (v98).
- 🎵 Música del inicio más relajada: tempo más lento, notas más espaciadas y suaves, y una melodía de 16 compases sin estribillo repetido (v99).
- 🎓 Amigos sorpresa (los que llegan al graduarse uno): en la Casa ya no se ve ni se dice su nombre, solo la silueta con '🎓 ???' (v100).
- 🕹️ Canción de la Sala de Juegos más lenta y relajada (misma melodía gamer, arpegio y bombo más suaves) (v101).
- 🎵 Canciones de los mundos aún más relajadas (más lentas, acompañamiento más espaciado). 🕹️ La canción gamer de la Sala de Juegos cambia cada semana de uso (S.arcT0; semana 0 = la original) (v102).
- ⏱️ Límite de tiempo por día: nuevas opciones 2:30 h, 3:30 h y 4:30 h (además de 30/45/60/90 min y sin límite) (v103).
- 🎓 5 amigos sorpresa nuevos para la graduación (de 10 pedidos): Osito, Alpaca, Ardillita, Hipopótamo y Cervatillo, con 3 etapas x 4 poses, frases y comidas favoritas. (v104).
- 🎓 Los otros 5 amigos sorpresa: Mapachito, Perezoso, Erizo, Panda Rojo y Nutria. Ya hay 10 nuevos para la graduación (v105).
- 🏡 Casa de Amigos, nuevas reglas (v106):
  - Crecen SOLO con el tiempo: 4 días bebé + 4 días chiquito (GROW_AT); tocar más no acelera. Grande 7 días → puede despedirse.
  - Despedida: 💎 400 + ⭐ 40 + medalla, postales y queda en el álbum. Solo la PRIMERA despedida de cada personaje trae un amigo sorpresa (ex) nuevo; después no llega nadie, solo se libera el lugar.
  - Máximo 5 amigos a la vez (MAX_PETS). Casa vacía = pantalla "La Casa está vacía"; en los juegos acompaña el Zorrito por defecto.
- 🛒 Mapachito, Perezoso, Erizo, Panda Rojo y Nutria pasan a la tienda de la Casa (2000-3000 💎); quedan 9 amigos sorpresa: koala, leoncito, tortuguita, buhito, osito, alpaca, ardillita, hipopótamo, cervatillo (v107).
- 🎁 Amigos sorpresa SOLO para la 1ª generación (h.gen1 = los amigos que tenía al activar la regla): cada uno de ellos al despedirse trae 1 sorpresa; los que llegan después (sorpresas o comprados) no traen nada. Con 5 amigos → 5 sorpresas y se acaban (v108).
- 🛒 Cuando se despide toda la 1ª generación (h.gen1 vacío), los amigos sorpresa que no le tocaron pasan a la tienda a 3000 💎 (exShop/friendPrice) (v109).
- 🔁 Frases que le costaron (error en algún paso) se guardan en S.phrMiss y vuelven en un juego de Frases al día siguiente, con esa frase primero; se dan por aprendidas tras 2 veces sin error (la 2ª a los 3 días) (v110).
- 🔊 Preguntas / ¿De quién es?: el parlante va al costado derecho del globo (centrado), ya no tapa la frase (v111).
- 👀 Preguntas y ¿De quién es? (nivel 4+): botón "¿Qué dice? Ver en castellano" para la pregunta; al acertar (o tras 2 errores) se muestra sola la traducción, y abajo queda escrita la respuesta correcta con su traducción (v112).
- 👂 Juegos de escuchar: al acertar (o tras 2 errores) aparece una tarjeta blanca con la palabra ESCRITA grande + dibujo + traducción chica, y se repite el audio en inglés (hearReveal). Escuchá y tocá: 2,6 s para leerla; Bingo también. Los textos de respuesta (rv-fb) ahora van en recuadro blanco. 🔇 Se sacó la traducción HABLADA en castellano de las palabras/respuestas en todos los juegos (llegaba tarde); quedan las voces del relator y los saludos (v113).
- 🎨 Pintá: después de acertar espera a que termine la frase "Great! The … is …!" antes de pasar a la siguiente (antes la cortaba) (v114).
- 📖 ÁLBUM DE FIGURITAS (album.js, botón 📖 en la barra de la Casa; también el botón 📒 de la Sala de Juegos) (v115):
  - 1 página por tema con palabras dibujables (178 páginas, ~1190 figuritas). Páginas bloqueadas hasta practicar ese tema.
  - Figurita: acertar la palabra en 3 días distintos, o por sobres (1 sobre por parada del camino; 3 figuritas de palabras ya practicadas).
  - Repetidas: 5 = 1 figurita faltante a elección. Premios: página completa 💎150+⭐10 · 1/3 de página = 1 sobre · cada 50 figuritas 💎200+medalla · brillante 1 de cada 10 (efecto holográfico CSS).
  - Primera vez: regala las figuritas de palabras ya dominadas (sin gemas) y 2 sobres.
  - Arte ChatGPT: ALB_ART[en] e ALB_UI en album.js (pendiente: recortar las hojas). El álbum viejo de la tienda (S.stk) quedó oculto.
- 💬 Charla con la mascota: +100 preguntas nuevas (118 en total: 35 nivel 1, 35 nivel 2, 30 nivel 3 nuevas) y rotación con mazo (S.chatDeck): no repite ninguna hasta pasar por todas las de su nivel (v116).
- 🎤 Micrófono: el reconocedor escribe números en cifras ("100", "3:30", "1st", "1.000.000"); ahora speechNorm() pasa todo a palabras antes de comparar (también "a hundred"="one hundred", guiones, o'clock) (v117).
- 📖 Álbum rehecho con arte ChatGPT (v118): SOLO figuritas dibujadas (img/alb/<palabra>.webp, lista ALB_HAS en album.js; sin emojis). Tapa, marco, marco dorado (brillante), sobre cerrado/abierto, medalla y cofre en img/alb/ui_*.webp. Hoy: 16 figuritas (Animales y Comida). Las palabras aprendidas (3 días) sin dibujo se pegan solas cuando llega su dibujo. PARA SUMAR: recortar la hoja con scratchpad gridcut.py a img/alb/ y agregar las palabras a ALB_HAS.
- 📖 Álbum: +32 figuritas (Colores, Números, Familia, El Cuerpo) → 6 páginas, 48 figuritas (v119). Hojas con varios objetos por celda (números): recortar con scratchpad cutmulti.py.
- 🏁 Carrera mágica: accesorios con anillos al triple de precio (360 a 1050 💍); paisajes igual; lo ya comprado se mantiene (v120).
- 📖 Álbum: +48 figuritas (Acciones, Mi Casa, Ropa, Escuela, Clima, Transporte) → 12 páginas, 96 figuritas (v121).
- 💕 Caricias en la Casa (petlove.js): cada mascota tiene 798 a 1134 frases distintas al tocarla (reacción + sonido de su animal × frases de cariño + sus frases propias de PET_CHAT); rotan sin repetir hasta decirlas todas (S.loveIx) (v122).
- 📖 Álbum: +48 figuritas (Naturaleza, Emociones, Deportes, Zoológico, Frutas y Verduras, Lugares, Más Acciones) → 19 páginas, 144 figuritas (v123).
- 📖 Álbum: +32 figuritas (Más Acciones, Profesiones, Juguetes, Bichitos y el chanchito de La Granja) → 23 páginas, 176 figuritas (v124). Falta la hoja de La Granja y El Mar.
- 📖 Álbum: +24 figuritas con el formato nuevo de 24 por imagen (6x4, 1024x1536; recortar con R=6 C=4 cutmulti.py) → 25 páginas, 200 figuritas (v125).
- 📖 Álbum: prueba de 48 figuritas en UNA imagen (8x6, 1024x1536) salió bien para objetos simples → 30 páginas, 248 figuritas (v126). cutmulti.py ahora detecta filas/columnas por las franjas blancas (R=8 C=6).
- 🏡 Casa: barra de arriba más compacta para que se vean completas las gemas y estrellas (hasta 6 cifras en 360 px) (v127).
- 📖 Álbum: +48 figuritas (Muebles, Comidas, Verduras, Más Frutas, Las Decenas, guitarra y piano) → 35 páginas, 296 figuritas (v128).
- 📖 Álbum ajustes (v129): figurita por aprender = acertar en 5 días distintos (antes 3); 1 sobre cada 3 paradas (antes 1 por parada); regalo inicial más estricto; página completa 💎50 + ⭐3 (antes 150+10). Canje rediseñado: 5 casilleros que se llenan con las repetidas ➜ sobre abierto, botón "¡Elegir mi figurita!", grilla con las figuritas y pantalla de "¡Nueva figurita!"; botón 🔁 muestra X/5.
- 📖 Álbum: +48 figuritas (Juguetes de Música, Tecnología, La Ciudad, Paisajes, Animales Salvajes) → 39 páginas, 344 figuritas (v130). Próxima hoja pedida (8x6): dinosaur dragon unicorn ghost alien monster / wizard fairy mermaid vampire day night / morning calendar birthday alarm_clock christmas halloween / easter fireworks twenty_one twenty_five thirty_three thirty_eight / forty_six fifty_two sixty_four seventy_seven eighty_five ninety_nine / math science art history geography homework / test crayon calculator pen medicine bandage / toothbrush soap shower vaccine wheelchair germ.
- 🔁 Canje: "¿Cuál querés?" ahora muestra cada página con todas sus figuritas: las que ya tiene apagadas con ✓ y las que le faltan resaltadas con borde dorado y "¡Te falta!" (v131).
- 🎁 Álbum: 1 sobre cada 9 paradas del camino (antes 3) (v132).
- 📖 Álbum: +48 figuritas (Fantasía, Fechas Especiales, Del 21 al 99, Materias, Salud) → 44 páginas, 392 figuritas (v133). Próxima hoja pedida (8x6): helicopter ambulance fire_truck police_car motorcycle scooter / tractor ship canoe traffic_light telescope ufo / galaxy shooting_star comet planet earth satellite / space lightning tornado fog umbrella snowman / thermometer storm ice sunrise wave ice_cream / chocolate candy lollipop cupcake pie pudding / birthday_cake cookie_jar shaved_ice party gift candle / confetti pi_ata invitation clown magic costume (ojo: piñata = pi_ata).
- 📖 Álbum: +48 figuritas (Vehículos, El Espacio, El Tiempo 2, Postres, La Fiesta) → 49 páginas, 440 figuritas (v134). Pendiente: decisión del dueño sobre pegar figuritas arrastrando (propuesta enviada).
- 🃏 Álbum: PEGAR FIGURITAS A MANO (v135). Las figuritas nuevas (sobres, aprender 5 días, canje) van a una BANDEJA (S.alb.tray) y se arrastran (o tocar figurita + tocar lugar) al lugar vacío, que muestra la PALABRA en inglés (opción B; en el mundo 1 también la silueta suave). Tocar el lugar = escuchar la palabra. 2 errores con la misma figurita → el lugar correcto brilla y muestra la silueta. "Pegar todas" chiquito abajo. Las figuritas de la bandeja no llevan la palabra (tiene que leerla). Sobres y canje solo con palabras BIEN aprendidas (learned(): 3+ días acertada o muchos aciertos). Botón de la Casa cuenta sobres + figuritas para pegar.
- 🎁 Álbum, reglas finales del dueño (v136): una palabra está APRENDIDA solo si la acertó en 5 días distintos. Cada 3 palabras aprendidas (con dibujo) = 1 SOBRE con esas 3 figuritas (S.alb.ready / S.alb.packQ). Sin sobres por paradas, sin sobre extra por 1/3 de página, sin regalo inicial. Sin repetidas → se sacó el CANJE. Las figuritas van a la bandeja y se pegan arrastrando. Los sobres genéricos que tenía guardados se reiniciaron.
- ☁️ Respaldo en la nube (v137, cloudsync.js): Firebase PROPIO english-quest-5d8f8 (no MOX). La app crea un usuario anónimo por celular y sube S (con name reemplazado por "Exploradora") a Firestore progress/{uid} cada 3 min y al salir. firebaseConfig no es secreto; seguridad = reglas (cada celular escribe solo su doc; lee solo lector@englishquest.app). La contraseña del lector va SOLO en la configuración del entorno de Claude (variable EQ_READER_PASS), nunca en el repo.
- 🎓 Certificados (v139, cert.js, botón 🎓 arriba en el camino): niveles por palabras dominadas (S.hist ≥3 aciertos y doble que errores): Starter 150 · A1 400 · A2 900 · B1 1600. Examen de 12 preguntas (6 escuchar, 6 leer), aprueba con 10; si no, reintenta al día siguiente. Aprobado: 💎100 ⭐10 y diploma imprimible con su nombre (solo local). S.certs.
- 🎨 Mi historieta (v140, create.js, botón naranja en el camino): elige fondo (16 mundos), pone sus mascotas y figuritas del álbum, las arrastra, agranda/achica/da vuelta, y les pone un globito en inglés armado con los patrones de Frases (PHR) o escrito por ella. ▶️ lee la escena. Guarda hasta 12 (S.comics). 💎15 la primera del día.
- 🎓 Diploma con arte ChatGPT (v141): img/cert/frame.jpg (marco A4 apaisado) + medallas img/cert/{starter,a1,a2,b1}.webp; botones Imprimir y Guardar PDF (A4 apaisado, 1 hoja).
- 🗑️ Se sacó Mi historieta (no le gustó al dueño) (v142).
- 🏠 Inicio: Desafío del día y La llave arcoíris comparten una fila (pt-row2) (v143). El dueño no quiere más filas en el inicio.
- 🔝 Barra de arriba del inicio: 🎙️ sin la palabra Voz, pastillas más compactas para que el número de gemas se vea completo (v144).
- 🔝 Inicio: sin gemas ni estrellas arriba (se ven en la Casa y la Sala de Juegos); quedan Nivel, 🏆, 🎓 y 🎙️ Voz más grandes (v145).
- 🏆 Trofeos rediseñados (v146, ach.js): 6 trofeos que suben bronce→plata→oro→diamante: Palabras aprendidas (100/400/900/1600), Mundos completados (1/3/5/10), Días seguidos (7/30/60/100, S.bestStreak), Álbum (25/100/250/440), Amigos que crecieron (1/3/6/10), La llave arcoíris (1/4/8/12). Gemas al subir (40/80/150/300). Lo ya logrado al estrenar queda marcado sin gemas (S.troph). Arte pendiente: img/troph/cup_{bronze,silver,gold,diamond}.webp (hoy emoji 🏆 con brillo).
- 📖 La llave arcoíris reescrita para 9 años (v147): misterio de los colores robados por Grisel, 12 capítulos × 7 páginas con diálogos, pasado, acertijos, código, orientación, matemática y valores; preguntas de comprensión más difíciles. Arte por capítulo pendiente (ChatGPT): img/story/ch1..ch12.webp y activar en STORY_ART.
- 🎨 La llave arcoíris con arte ChatGPT (v149): img/story/ch1..ch12.webp (una escena por capítulo con personajes secundarios). Con arte se quitan los emojis que repetían lugares/personajes; quedan solo efectos.
- 🎨 Cuentos: las mascotas se integran a la escena (v150): sombra de contacto, respiración desde los pies (no flotan), filtro de color y capa de luz soft-light según cada capítulo (TONE en weekly.js), luz de borde en escenas de noche/mar/espacio, bruma y viñeta suaves. Sombra/respiración/bruma también en los cuentos del camino.
- 📖 Cuentos con look de libro (v151): mesa de madera, hoja de papel con lomo y hojas apiladas, ilustración impresa con marco, letra de libro (Georgia/Noto Serif) con letra capital roja, traducción en cursiva con ❦, número de página y animación de dar vuelta la hoja. Aplica a todos los cuentos.
- 🏆 Sala de trofeos con arte ChatGPT (v152): fondo img/troph/room.webp, cinta del título, pedestales con el nombre en la placa, copas bronce/plata/oro/diamante con el emblema en el círculo, copa con candado si no lo ganó, desafíos semanales en el cartel de madera.
- 🧪 Panel de padres: "Abrir sobre de prueba" (albumDemo) para probar pegar figuritas; al cerrar el álbum se restaura S.alb (v153).
- 🔇 Sin música en el inicio; solo suena la canción gamer en la Sala de Juegos (v154).
- 🃏 Álbum: si no quedan palabras por aprender, las 1-2 figuritas sobrantes salen en un último sobre (440 = 146 sobres de 3 + 1 de 2) para que se pueda completar (v155).
- 🎉 Ceremonia al aprobar un certificado (v156, ceremony() en cert.js): rayos dorados girando, medalla del nivel que entra girando, confeti, zorrito, "Congratulations, [nombre]!" con voz, y el diploma entra con animación al tocar "Recibir mi diploma".
- 🔔 Certificados (v157): cuando puede rendir, el botón 🎓 del inicio brilla en dorado con globito "¡Rendí!", y 1 vez por día aparece una ventana con la medalla del nivel y "📝 Rendir ahora" / "Más tarde".
- 🧱 Brick Breaker: la paleta va más arriba (padY = H - max(120, 17% de H)) para que el dedo quede debajo sin taparla; se controla tocando en cualquier parte (v158).
- 🧱 Brick Breaker: botones ⬅️ ➡️ dibujados en la franja de abajo (uno en cada extremo); mantener apretado mueve la paleta; se iluminan en amarillo al apretar; también se puede seguir moviendo con el dedo (multitouch) (v159).
- 🧱 Brick Breaker: paleta más arriba todavía (H - max(170, 25% de H)); los botones quedan más grandes en la franja de abajo (v161).
- 🧱 Brick Breaker: el menú ya no deja elegir nivel; muestra y juega siempre el nivel actual (el más alto alcanzado). Sin "Tu mejor nivel" (v162).
- 🦊 Juego nuevo "Laberinto" (v164, maze.js, Sala de Juegos 3000 💎, 1 🔮 por partida, no da gemas): juego de laberinto ORIGINAL (no copia de Pac-Man). La cabeza de su mascota (img/maze/<pet>_o/_c, 8 mascotas; otras usan el zorrito) va de frente masticando; pasillos de 1 carril con paredes de caramelo rosa/turquesa; laberinto nuevo cada partida (DFS 7x9 → 15x19 + rodeos). Come gemitas; junta las letras de la palabra en orden (palabras con dibujo, 3-6 letras); 2-3 nubecitas grises persiguen (chase/ahead/wander); estrella arcoíris 7 s las asusta y se pueden comer; frutas bonus con su nombre en inglés. Control: cruz de 4 flechas, deslizar el dedo y teclado. Gana al comer todas las gemas → siguiente laberinto (S.maze).
- 🔤 Nombres de los juegos de la Sala en inglés (v165): Magic Run (antes Carrera Mágica), Dino Adventure (antes Dino Aventura), Maze Quest (antes Laberinto).
- 🧱 Brick Breaker: las flechas mueven la paleta más despacio (arranca a ~1/3 de la velocidad anterior y acelera suave si mantiene apretado) (v166).
- 🕹️ Brick Breaker: barra de velocidad de las flechas en el menú (1 a 10, S.brk.spd, por defecto 6; marca naranja "antes" = 5 = velocidad de v168) (v169).
- 🧱 Brick Breaker más difícil (v170): pelota más rápida (4.2 + 0.25 por nivel, tope 8.2), más filas, ladrillos duros desde el nivel 2, triples desde el 4, de metal desde el 5, paleta más angosta. Velocidad de las flechas fija = la de la barra (sin aceleración), igual en todos los niveles.
- 🧱 Brick Breaker (v171): barra más larga (33% → mín 22%); niveles pares = los ladrillos forman una figurita del álbum (img/alb) que se desarma al romperlos; poder nuevo 🔵 Pelota gigante (35 💎, 10 s, radio 19, atraviesa y rompe hasta 4 por pasada y los duros de un golpe, metal no); ladrillos duros sin puntitos: borde dorado (más grueso en los de 3, con brillo que pasa), al golpearlos destello + chispas, se oscurecen y aparece una grieta; en los niveles con figura el borde no se dibuja para no tapar el dibujo.
- 🧱 Brick Breaker (v172): sin puntitos en ningún ladrillo (se sacaron los de los ladrillos con poder). Duros reforzados: marco oscuro + marco dorado interior; los de 3 golpes además con franjas doradas en diagonal.

## Resumen 1/12 → 6/12/2026 (v173 → v382)

### Sala de Juegos (estado actual)
- Juegos que se compran con 💎 y se juegan con 🔮: Magic Run, Brick Breaker, Buggy Splash (buggy.js), Letter Pop (lp.js, 4000 💎),
  Maze Quest (maze.js, 3000), Cristales del Caos (chaos.js, 2500), Portal Rush (prush.js, 2000), **Arena Mágica (cards.js, 5000)**.
- Se sacaron: Dino Adventure, Bubble Lab y Magic Guardians (se devolvieron las gemas a quien los había comprado).
- Sin barra de título: ✕ flotante. 100 temas gamer de fondo, uno por día.
- **Aprobación de juegos:** NEED_OK en index.html. Los juegos de esa lista quedan ocultos en la Sala hasta que el dueño los publique
  desde el panel de padres. Hoy ocultos: Maze Quest, Cristales del Caos y Portal Rush.

### Arena Mágica (cards.js) — juego de cartas por turnos estilo Axie, publicado a 5000 💎 (v372)
- Equipo de 3 (adelante / al medio / atrás) + banco de suplentes en "Mi equipo". 8 peleadores bebé → Guerrero → Maestro
  (evolución por nivel, arte propio por etapa en img/cb/f). Casa de Guerreros para adoptar y hacer huevos 🥚 con 🪙 120.
- Pelea horizontal (si el celular está vertical se dibuja girada): orden por velocidad, cartas que suben desde abajo, energía
  (empieza 3, +2 por turno, tope 10; etiqueta "Energía" y ventanita explicativa al tocarla), VERSUS con caras antes de cada pelea.
- Golpes: cuerpo a cuerpo con poses dibujadas (img/cb/m), poses de golpeado (img/cb/h), efectos por elemento (img/cb/x).
  Sin oscurecer ni mover la pantalla (pedido del dueño).
- **Mapa de aventura (v377–v382):** el botón 🗺️ AVENTURA abre un camino vertical de 7 zonas × 5 paradas (la 5ª es el jefe):
  Pradera Arcoíris, Bosque de Musgo, Costa de Coral, Montañas de Hielo, Bosque de las Sombras, Portales Flotantes, Castillo Real.
  Paneles en img/cb/map/z1..z7.jpg (1024x1536 → 720 px), íconos de paradas/cofre/cartel/pin/huellas/polvo en img/cb/map/.
  Posiciones de las paradas en MAPP (cards.js, % del panel). Al ganar vuelve al mapa y el equipo camina a la parada siguiente.
  Después del nivel 35 da otra vuelta ("Vuelta 2").
  Cofre al lado de cada jefe: al vencerlo brilla y al abrirlo da 🪙 monedas de la Arena (150 + 50 por zona), NUNCA gemas
  (pedido del dueño). Se guarda en S.cb.chests. Arte: cofre con monedas img/cb/map/chestc.webp, pila coins.webp y moneda coin.webp (reemplaza el emoji 🪙 en la Arena, variable CO).
- **Fondos de batalla por zona:** ZBG en cards.js → img/cb/bg/z2..z7.jpg; zona 1 usa img/cb/arena.jpg.
- Zona de pruebas del panel de padres: da 💎 de sobra y no guarda nada al salir. "Probar lo último" abre la Arena.

### Mi Isla (isla.js)
- Isla con edificios que se construyen con gemas (obras de 1 a 3 días, cada lección adelanta 2 h), interiores con actividades,
  decoraciones, mascotas adoptadas, Lola y Tobi con ropa y pedidos diarios en inglés, nivel de la isla con XP (needXP = 50+30*(nivel-1)).
- La Casa de Amigos se entra desde la isla (la casita).
- Isla del Mar (puente en nivel 4): misiones MIS2 reordenadas para no trabarse; BLV con niveles de desbloqueo más bajos;
  interiores nuevos con actividades: castillo de arena, vóley, muelle, pesca y casa de playa (v376).

### Aprendizaje y otros
- Lecciones con 8+ mecánicas nuevas mezcladas (¿Dónde está?, ¿Qué falta?, sombras, poción mágica, armar palabra, etc.).
- Repetir paradas viejas no da gemas ni cristales. Las primeras 30 actividades del día dan gemas completas, después la mitad.
- Botones y menús en inglés día por medio (i18n.js).
- Álbum: hoy cuenta como aprendida a los 3 días; hasta 3 sobres por día (paradas 1, 3 y 5); muchas hojas nuevas de figuritas.
- Sin cuentos semanales (se sacó la Llave arcoíris del inicio).
- Panel de padres rehecho: nivel por certificados, palabras, tiempo de juego; se abre con huella o clave; sin sección de trofeos;
  botón para regalar un sobre.
- Nube: resumen anónimo semanal (summary/{uid}) en el Firebase propio de la app.
- Diploma A4 horizontal, se comparte por WhatsApp como PDF.

### Pendiente
- 👹 Arena — JEFES NUEVOS (pedido 8/12) · ✅ HECHO: zona 1 Caracol Arcoíris (v431) y zona 2 Gólem del Musgo (v432). Dueño 8/12: los otros 5 jefes también parecen sticker (medio cuerpo, borde recto) → zona 3: ✅ Rey Cangrejo de Coral (v433). CAMBIO del dueño (8/12): los otros le gustan, solo tienen que verse DE CUERPO ENTERO → zonas 4-7 = MISMO personaje (Dragón de Hielo, Gato de las Sombras, Mago del Portal, Rey del Caos) redibujado de cuerpo entero con hoja 3x3, guardado en img/cb/boss/<id>0-3 con el mismo id (dragon, cat, wizard, king) y agregado a NBOSS. Pedir las hojas mirando a la DERECHA (el juego espeja a los rivales): rediseñar los jefes de las primeras zonas. Al dueño no le gustan la Nube Traviesa (zona 1, Pradera Arcoíris, 💧) ni la Bruja del Musgo (zona 2, Bosque de Musgo, 🌿): "parecen sticker". Quiere OTROS TIPOS DE MONSTRUOS, con el mismo estilo ilustrado de los peleadores (no recortes tipo sticker). Plan: hoja 3x3 por jefe en ChatGPT (idle, poder, golpeado, KO + versus), guardarlos en img/cb/boss/<id>0-3.webp (NO pisar img/cc/boss, que es del arte viejo) y cambiar BOSS[0] y BOSS[1] + BOSS_EN en cards.js; bimg() tiene que buscar primero en img/cb/boss/.
- Publicar (o no) Maze Quest, Cristales del Caos y Portal Rush: decide el dueño.
- 🌌 Arena — LEGENDARIOS EN COLA (pedido 8/12): peleadores legendarios más poderosos que son animales de OTROS PLANETAS. Tienen que sentirse como progreso, tanto para usarlos como para pelear contra ellos. Propuesta enviada al dueño: portal galáctico en el mapa (después del nivel 40 / con un Maestro), zonas-planeta nuevas, cada legendario aparece primero como jefe; vencerlo lo desbloquea en la Casa (silueta 🔒 hasta entonces) y ahí se compra con 💎 (caro); sin evolución (ya nacen fuertes) o 1 sola. DECIDIDO por el dueño (8/12): 4 legendarios (uno por planeta), portal en el nivel 40 que se abre con al menos 1 Maestro, precio 800 💎 cada uno (se desbloquean venciéndolos como jefe). Arte con ChatGPT (personaje, cara versus, carta legendaria, fondo de cada planeta).
- ✅ HECHO (v442, 9/12): 📖 Cuento del día bilingüe (daily.js) como premio en la pantalla de "¡Meta del día cumplida!". texto corto que un día aparece en castellano y al día siguiente el mismo en inglés (técnica preview-review). Propuesta: día 1 en castellano con 3-4 palabras clave en inglés resaltadas; día 2 el mismo texto en inglés con audio, tocar una palabra muestra la traducción, y 2-3 preguntas de comprensión en inglés.
  - ✅ Arena hecha en v428 (ver abajo). Falta decidir si se aplica a otros textos (inicio, cuentos).
- Más vocabulario, más frases y más juegos para aprender (backlog de arriba).
- 📖 Álbum: +48 figuritas (Playa, Estaciones, Cocina, Arte, Tecnología, Viaje, Mar, Insectos, Plaza, Mi Cuarto, Granja, Frutas, empanada) → 831 dibujadas (v391). Recorte nuevo: scratchpad cutblob.py (detecta cada dibujo aunque las filas se toquen). Faltan 1239 palabras sin dibujo.
- 📖 Álbum: +96 figuritas (hoja de objetos: Oficina, Bebidas, Comidas del Mundo, Súper, Plaza, Cocina, Jardín, Ropa · hoja de animales: Aves, Australia, Sabana, Selva, Insectos, Mar) → 927 dibujadas (v392). Faltan 1143 palabras sin dibujo.
- 📸 Safari (v393): +51 animales (127 en total) y TODOS se ven con el dibujo del álbum (sfIco usa albArt; emoji solo si no hay dibujo: boar, rat). Tags nuevos ya listos para fondos futuros: australia, desert, river, mountain (falta el arte y sumarlos a SAFARI_SCENES con la posición de los 3 arbustos).
- 📸 Safari (v394): +4 paisajes (Australia, Río, Desierto, Montaña; img/safari_<id>.jpg 720x1209) → 9 paisajes que rotan. Arbustos en [[0.16,0.73],[0.496,0.73],[0.838,0.73]].
- 📖 Álbum: +96 figuritas (transporte, paseos, juegos, castillos, espacio, inventos, ciencia, pileta, invierno · casa, baño, cocina, juguetes, postres, campamento, costura, escuela) → 1023 dibujadas (v395). Recorte con WT=248 ERODE=1 (cutblob.py) para no comer partes blancas ni dejar borde claro. Faltan 1047.
- 📖 Álbum: +48 figuritas (comidas argentinas, desayuno, postres, frutos secos, mascotas, granja, arte, energía, escuela, baño, ropa, piglet) → 1071 dibujadas (v396). Faltan 999.
- 📖 Álbum: +48 figuritas (formas, música, súper, cine, cocina, invierno, parque de diversiones, ciudad, ciencia, espacio, juguetes, inventos) → 1119 dibujadas (v397). Faltan 951 (muchas son abstractas: verbos, adjetivos, conectores).
- 📖 Álbum: +24 figuritas de personajes (oficios, pirata, princesa, caballero, príncipe, genio, fénix) → 1143 dibujadas (v398).
- 📖 Álbum: +24 figuritas de personajes (familia, viajes, oficios, circo, monstruos simpáticos) → 1167 dibujadas (v399).
- 📖 Álbum: +48 figuritas (lugares de la ciudad, partes de la casa, paisajes, cielo, animales bebés del bosque) → 1215 dibujadas (v400).
- 📖 Álbum: +24 figuritas de VERBOS como escenitas (see, hear, smell, kick, sweep, yawn, whisper…) → 1239 dibujadas (v401).
- 📖 Álbum: +24 figuritas de SENTIMIENTOS (proud, brave, jealous, nervous, curious, lonely, grumpy, amazed, homesick, lucky…) → 1263 dibujadas (v402).
- 📖 Álbum: +24 figuritas de verbos 2 (cocina, compartir, moverse) → 1287 dibujadas (v403).
- 📖 Álbum: +24 figuritas de verbos 3 (cocina, ganar/perder, casa, movimientos, deportes, naturaleza) → 1311 dibujadas (v404).
- 📖 Álbum: +24 figuritas de ADJETIVOS (soft, heavy, empty, tiny, huge, crunchy, sour, spicy, broken, sticky…) → 1335 dibujadas (v405). Faltan ~735 (sobre todo pasados, conectores, días/meses/horas, números grandes).
- 🖼️ Juegos con dibujos del álbum (v406): wPic(w)/wArt(w) en index.html (figurita si existe, si no emoji; ART_ALT para orange/wave/saw). Lecciones (pic/listen/memoria/feedback), Monstruo, V/F, Tienda, Sopa, Crucigrama, Ordenar, Contar, Escuchá, Baile, Repaso, Dictado, Letra que falta, Bingo, Chat, Magic Run, Buggy, Maze, Brick. Palabras 'sin buen dibujo' (np) que ahora tienen figurita vuelven a los juegos de dibujo (picW, hasPic). Falta: juegos en canvas (Kart, Blaster, Cristales) siguen con emoji.
- v407 (6/12): revisión general de pantallas y juegos en celular; arreglado Ordená que fallaba con unidades de frases; el Monstruo con unidades de frases pide comida.
- v408 (6/12): publicados en la Sala Maze Quest, Cristales del Caos y Portal Rush a 200 💎 (NEED_OK vacío; la sección de aprobación del panel se oculta si no hay juegos pendientes).
- v409 (8/12): Arena Mágica: nuevo peleador 🐼 Panda (Naturaleza, ❤️420, lento; cartas Bamboo Smash y Bamboo Snack; 3 etapas con arte en img/cb/f/panda*). Se adopta por 💎230 o se gana al pasar el nivel 12.
- v410 (8/12): Panda completo en la Arena: rig por partes del bebé (cabeza, cuerpo y capa de hojas que flamea; RIG.panda), retrato VS (v/panda), piña/patada (m/panda_a|b), golpeado/sale volando (h/panda_a|b) y 8 cartas con arte propio (c/p/panda_*).
- v411 (8/12): publicado el informe semanal del 7/12 (reports/weekly.json) que la revisión automática no pudo subir por falta de permiso, con sus 2 mejoras: repaso espaciado de palabras difíciles (review.js, S.revOk) y medición aparte de gemas/minutos de Isla y Casa (ecoCtx 'isla', islMin/casaMin en el resumen).
- v412 (8/12): Economía del álbum (dueño): las figuritas que llegan de golpe porque una palabra ya aprendida recibe su dibujo después (a.known/a.late, item lt en la bandeja) se festejan pero NO dan gemas (ni página completa ni cada 50; sí estrellas y medalla). Medición: lo que pasa con el álbum abierto figura como 'album' en el resumen (antes caía en 'home'/Casa). Motivo: del 4 al 8/12 ~5800 💎 figuraron como Casa y eran del álbum por las ~600 figuritas nuevas.
- v413 (8/12): la revisión semanal automática pasa a los sábados 20:02 (antes lunes 20:30) y pide permiso de escritura al repo antes de empezar (add_repo), porque el 7/12 no pudo subir el informe. Texto del panel actualizado.
- v414 (8/12) Economía (dueño): 🎯 premiar acertar: lección perfecta 20→30 💎 y juego de parada sin errores 12→18 💎 (+50%, NODE_ERR/NODE_ANS se cuentan en markWord solo en lecciones y paradas, nunca en la Sala); acertar una palabra difícil = +5 💎 (1 vez por palabra por día, máx. 10/día, S.hardB). Sin gemas: despedir mascota (GRAD_GEMS 400→0, quedan ⭐40 y medalla), certificado (antes 100, quedan ⭐10 y diploma) y trofeos (ach.js). Siguen dando gemas los desafíos semanales (30).
- **v415 (8/12)** — 💎 una sola moneda: las ⭐ ya no se gastan (son puntaje). Comida del almacén con 💎 (⭐×5 por paquete de 3). Juguetes/baño/dormir con 💎: chiquitos se gastan (globo 5 usos, burbujas/champú/jabón 8, lucecita/canción/medias 10, cepillo 15; ⭐×3) y grandes quedan para siempre (⭐×10); lo ya comprado sigue para siempre. Remedios: jarabe gratis, pastilla 20 💎, veterinario 40 💎 (dan más cariño). Ropa mágica y karts solo con 💎; cristal = 60 💎. Comidas y cuidados básicos siguen gratis. Mensajes de 'te faltan' invitan a hacer una lección.
- **v416 (8/12)** — 8 escenarios de mundo nuevos (desde el mundo 17, para que no se repitan 'La playa II', etc.): pueblo de Navidad, isla pirata, circo, parque de diversiones, cueva de cristales, campamento, jardín gigante, biblioteca mágica. Se agregan al final de WTHEMES (los mundos ya jugados no cambian). Por ahora con colores y emojis; faltan los fondos img/world_<id>.jpg (720×1260) de ChatGPT.
- **v417 (8/12)** — Regla del dueño: los mundos NO repiten fondo, nombre ni decoración. 15 escenarios más (volcán, reino, tren, arcoíris, fábrica de juguetes, sabana, robots, museo, bomberos, hospital de animales, aeropuerto, estadio, castillo de fantasmitas, taller de arte, bosque de otoño): ahora hay un escenario único por cada mundo con vocabulario nuevo (5–39). Si se suma vocabulario, sumar escenarios al final de WTHEMES.
- **v418 (8/12)** — 20 fondos nuevos de mundo (img/world_<id>.jpg, 720×1260): pirata, circo, parque, cristales, campamento, jardín, biblioteca, volcán, reino, tren, arcoíris, juguetes, sabana, robots, museo, bomberos, hospital de animales, aeropuerto, estadio, fantasmitas.
  - ✅ HECHO (v443-v444): fondos de 3 mundos → `xmas` (🎄 Pueblo de Navidad, mundo 17 — el más urgente, llega ~13/12), `art` (🎨 Taller de arte, mundo 38) y `autumn` (🍂 Bosque de otoño, mundo 39). Al subirlos, agregarlos a WIMG.
- **v419 (8/12)** — 🧠 Hábitos (Kahneman, habits.js): cierre feliz al cumplir la meta (compañero 'See you tomorrow!' + sobre; 2 si acertó ≥80%), última pregunta fácil y una palabra vieja en cada lección, resumen de ayer al abrir + 'tus amigos te esperan', sorpresa 1/día al azar (sobre), botón ▶ Seguir, meta diaria por defecto 3, escudo de racha visible 🛡️, hitos de racha 7/14/30/60/100 (medalla + sobres, sin gemas), nombre propio para cada mascota (✏️ en la Casa), vitrina 'Mi colección', 'N palabras' y cartel cada 50, barra del mundo y 'a N paradas del cofre', pausa de 1,5 s en palabras difíciles, precisión al terminar la lección. Decorar ya existía en la Isla.
- **v420 (8/12)** — Isla: la tarjeta de misión se achica con '–' a un botoncito '📋 0/2' (se acuerda la preferencia). Isla del Mar: las misiones que necesitan un edificio (faro azul → catalejo, heladería, acuario, cofre) se saltean mientras no esté construido; vuelven en su turno cuando lo construye.
- **v421 (8/12)** — Isla: los edificios entran al primer toque (0,26 s, con efecto de apretado) y nunca se abren dos habitaciones encimadas (eso tildaba los juegos). Cabaña de pesca rehecha: 'Pesca rápida' — las cosas nadan por el agua, el pingüino pide una en inglés, al tocarla salta con chapuzón (sonido) a la canasta; 6 pescas sin esperas; 2 errores → brilla la correcta.
- **v422 (8/12)** — Arena: experiencia por pelea (ganar 30+nivel, jefe +20, perder 12; subir de nivel n→n+1 = 50×n XP; Guerrero ≈10 victorias, Maestro ≈45), barras de XP, regalos de nivel visibles en mapa y Casa de Guerreros, +100 monedas si ya tenía el regalado.
- **v423 (8/12)** — Arena: se quitan los regalos de personajes por nivel; los guerreros nuevos solo se compran con gemas.
- **v424 (8/12)** — Arena: 📈 dificultad progresiva (rivales: vida +5%/nivel y ataque +4,5%/nivel desde 75%; se olvidan cartas 22%→0% al nivel 19; desde nivel 8 atacan al más débil hasta 50%; rivales Guerreros desde nivel 10 y Maestros desde 25; jefes +15% vida por zona y ataque especial desde el 2º jefe) y 💗 Cariño opción C (ficha del guerrero: mimar +5 ×3/día, snack 30 monedas +10 ×2/día, entrenar inglés con palabras ya aprendidas +5 por acierto 1/día, visita diaria +5, pelear +3; 💗70+ = +50% XP; Maestro pide nivel 8 + 💗100; los que ya eran Maestro quedan con 💗100).
- **v425 (8/12)** — 🎄 Fondo del mundo 17 (Pueblo de Navidad): img/world_xmas.jpg 720x1260, 210 KB. Faltan art y autumn.
- **v426 (8/12)** — Arena más lenta (pedido del dueño): ganar 8 + nivel/10 XP (jefe +5), perder 3; nivel n→n+1 = 100×n XP. Cariño: visita +2, mimar +1 ×3, snack +2 ×2, entrenar +1 por acierto, pelear +1 hasta 3/día; 💗70+ = +25% XP. Simulado con 9 peleas/día cuidándolo: Guerrero ≈ 7 días, Maestro ≈ 21 días (sin cuidarlo el 💗100 tarda ~34 días).
- **v427 (8/12)** — 🔮 = 1 pelea en la Arena (antes 3); entrar a la Arena es gratis (cuidar/armar equipo), el 🔮 se usa al empezar cada pelea (ya no se pierden peleas al cerrar la app). Aviso de idioma del día con 🇪🇸 en vez de 🇦🇷.
- **v428 (8/12)** — 🌐 Arena Mágica día por medio castellano/inglés (usa uiLang() de i18n.js, respeta el ajuste del panel de padres): helpers T/TX/TH en cards.js, 37 descripciones de cartas en inglés (CDT_EN), jefes, zonas, etapas y todas las pantallas. En días en inglés tocar un texto subrayado muestra el castellano; avisos importantes con ayuda (castellano) entre paréntesis; cartel diario del idioma. La pregunta del entrenamiento de inglés queda siempre en castellano.
- 🌌 Arte legendario Magmaraptor recortado (8/12, todavía sin usar hasta programar los legendarios): img/cb/f/magma0-3 (parado, poder, golpeado, derrotado), m/magma_a|b (zarpazo, embestida), h/magma_a|b (golpeado, sale volando), v/magma (versus). Recorte: scratchpad legcut.py (hoja 3x3 fondo blanco). Faltan carta Meteor Rain y fondo del Planeta Volcán; luego Glacior, Floralux, Nebulyx.
- 🌌 Planeta Volcán: mapa img/cb/map/p_volcano.jpg (720x1080) y pelea img/cb/bg/p_volcano.jpg (1600x900); cartas de Magmaraptor img/cb/c/p/magma_{meteor,lavashield,magmabite,crystalburst}.webp (sin usar todavía).
- 🌌 Arte Glacior recortado (8/12): img/cb/f/glacior0-3, m/glacior_a|b, h/glacior_a|b, v/glacior (legcut.py con umbral 246 para no borrar la panza blanca).
- 🌌 Cartas de Glacior: img/cb/c/p/glacior_{cometwave,frostshield,auroraheal,icespikes}.webp (gridcut.py con LT=244 para no transparentar la panza blanca).
- 🌌 Luna de Hielo: mapa img/cb/map/p_ice.jpg y pelea img/cb/bg/p_ice.jpg. Glacior completo.
- 🌌 Arte Floralux recortado (8/12): img/cb/f/floralux0-3, m/floralux_a|b, h/floralux_a|b, v/floralux (legcut.py umbral 246).
- 🌌 Cartas de Floralux: img/cb/c/p/floralux_{starbloom,petalshield,vinewhip,butterflystorm}.webp (gridcut LT=240).
- 🌌 Planeta Selva Estelar: mapa img/cb/map/p_jungle.jpg y pelea img/cb/bg/p_jungle.jpg. Floralux completo. Falta Nebulyx (Nebulosa).
- 🌌 Arte Nebulyx recortado (8/12): img/cb/f/nebulyx0-3, m/nebulyx_a|b, h/nebulyx_a|b, v/nebulyx (legcut.py ahora separa por componentes conectados a 1/4 de escala, para dibujos que se superponen en la fila).
- 🌌 Cartas de Nebulyx: img/cb/c/p/nebulyx_{blackhole,ringshield,stardust,cometclaw}.webp (gridcut LT=240).
- 🌌 Nebulosa: mapa img/cb/map/p_nebula.jpg y pelea img/cb/bg/p_nebula.jpg. ✅ TODO EL ARTE DE LOS 4 LEGENDARIOS LISTO (8/12). ✅ Programados en v429: portal nivel 40 + 1 Maestro, 4 zonas-planeta (mapas p_volcano/p_ice/p_jungle/p_nebula, peleas bg/p_*), legendario como jefe de cada planeta, desbloqueo en la Casa y compra 800 💎, elemento ⭐ Estelar para Nebulyx.
- **v429 (8/12)** — Arena: 🌌 LEGENDARIOS programados. Botón "🌌 Portal Estelar" en el inicio de la Arena (se abre con el nivel 40 del mapa ganado + 1 ⭐⭐⭐ Maestro; si no, muestra qué falta). 4 planetas en orden (Volcán → Hielo → Jungla → Nebulosa), cada uno con 5 paradas sobre su mapa `p_*` y peleas con su fondo `bg/p_*`; en la parada 5 espera el legendario como jefe (+30% vida que un jefe normal). Al vencerlo se abre el planeta siguiente y aparece en la Casa (sección "🌌 Legendarios" con siluetas) para adoptarlo por 800 💎. Revancha libre contra el legendario ya vencido. Legendarios: sin evolución, ~30% más fuertes, 4 cartas propias cada uno. Nuevo elemento ⭐ Estelar (Nebulyx): le gana a todos y solo pierde con otro Estelar. XP por pelea ×3 (ganar 24 + 2×nivel/10, jefe +12; perder 8) porque ahora 1 🔮 = 1 pelea (~4 por día): Guerrero ≈ 1 semana, Maestro ≈ 4 semanas.
- **v430 (8/12)** — Arena: legendarios MÁS DIFÍCILES (pedido del dueño). Como jefes: vida 1430×1.5 (+12% por planeta), ataque ×1.2 (+6% por planeta), juegan hasta 3 cartas por ronda (los jefes comunes 2), nunca se "olvidan" cartas y 60% de las veces atacan al más débil. Nebulyx compensado (vida ×0.8, ataque ×0.6) porque su ⭐ Estelar ya le da +30% contra todos. Simulado con un bot tonto y equipo de Maestros nivel 10: gana ~1 de cada 6 contra Magmaraptor, ~1 de 3 contra Glacior y Nebulyx (antes ~1 de 2); un jefe común del nivel 45 lo gana siempre. Además, los legendarios de ella ahora sí son más fuertes que un Maestro: vida ×1.9 y ataque ×1.35 (Maestro ×1.6 y ×1.2). Ajustes rápidos para probar: window.LGH / LGA / LGN / LGNH.
- **v431 (8/12)** — Arena: nuevo jefe de la zona 1, 🐌 Caracol Arcoíris (Rainbow Snail, 💧), reemplaza a la Nube Traviesa. Arte en img/cb/boss/snail0-3.webp (idle, poder, golpeado, KO; espejado para que mire a su equipo rival) y versus img/cb/v/snail.webp. bimg() busca primero en img/cb/boss/ los jefes de NBOSS. El VS de jefes centra la cara un poco más arriba (object-position 50% 36%).
- **v432 (8/12)** — Arena: nuevo jefe de la zona 2, 🌳 Gólem del Musgo (Moss Golem, 🌿), reemplaza a la Bruja del Musgo. Cartas: vine, shield, tornado, leaf (más tanque, sin veneno). Arte en img/cb/boss/golem0-3.webp y versus img/cb/v/golem.webp (la hoja vino mirando a la derecha: no hace falta espejar).
- **v433 (8/12)** — Arena: nuevo jefe de la zona 3, 🦀 Rey Cangrejo de Coral (Coral Crab King, 💧), reemplaza al Rey Pulpo. Cartas: whirl, punch, wave, bubble. Arte en img/cb/boss/crab0-3.webp y versus img/cb/v/crab.webp.
- **v434 (8/12)** — Arena: Dragón de Hielo (zona 4) redibujado DE CUERPO ENTERO y con MOVIMIENTO POR PARTES (primer jefe con rig). Nuevo id de jefe `icedragon` (antes `dragon`, que además chocaba con el retrato VS del dragón de fuego peleador). Poses en img/cb/boss/icedragon0-3.webp, partes en img/cb/r/icedragon_{full,body,head,tail}.webp (RIG.icedragon, cola con transform-origin 94% 65%), VS img/cb/v/icedragon.webp. Código: si RIG[f.boss] existe, el jefe quieto usa rigHTML y al atacar/recibir golpe/KO muestra la pose dibujada en una capa .cb-bp (clase .bpo). Para sumar rig a otro jefe: hoja de partes (completo, cuerpo, cabeza, cola) → scratchpad rigice.py → RIG[<id>]. Pendiente: hojas de partes para caracol, gólem y cangrejo si el dueño quiere; gato, mago y rey de cuerpo entero.
- **v435 (8/12)** — Arena: Gato de las Sombras (zona 5) de cuerpo entero y con movimiento por partes (id de jefe `shadowcat`, antes `cat`). Poses img/cb/boss/shadowcat0-3, partes img/cb/r/shadowcat_*, VS img/cb/v/shadowcat. La cola no la encontró solo el script: se ubicó buscando solo en el lado izquierdo; se borró el blanco encerrado entre la cola y la capa en el dibujo completo.
- **v436 (8/12)** — Arena: Mago del Portal (zona 6) de cuerpo entero y con movimiento por partes (id `portalwizard`, antes `wizard`): cabeza con sombrero y barba, cuerpo, y el BASTÓN como pieza móvil (rgStaff, se balancea desde la mano). Poses img/cb/boss/portalwizard0-3 (cortadas con HOLE=99999999 en legcut.py para no agujerear la barba blanca), partes img/cb/r/portalwizard_*, VS img/cb/v/portalwizard.
- **v437 (8/12)** — Arena: Rey del Caos (zona 7) de cuerpo entero y con movimiento por partes (id `chaosking`, antes `king`): cabeza con corona y barba, cuerpo, y la CAPA como pieza móvil (rgCape, ondea desde los hombros). Poses img/cb/boss/chaosking0-3, partes img/cb/r/chaosking_*, VS img/cb/v/chaosking. La cabeza venía dibujada más grande en la hoja de partes: se ubicó con escala 0.4–0.8. Con esto los 7 jefes de zona quedaron rediseñados.
- **v438 (8/12)** — Arena: arreglo de orientación. Los jefes nuevos (NBOSS: caracol, gólem, cangrejo, dragón de hielo, gato, mago, rey) miraban para afuera estando quietos porque `.cbL .cb-f.boss .cb-im{transform:none}` anulaba el espejado (los jefes viejos venían dibujados mirando a la izquierda). Ahora el fighter lleva la clase `nb` y `.cb-f.boss.nb .cb-im` se espeja. La hoja de partes de caracol/gólem/cangrejo vino con personajes distintos a las poses (y al gólem le faltaba un puño), así que esos rigs NO se instalaron.
- **v439 (8/12)** — Arena: Caracol, Gólem y Cangrejo (zonas 1-3) con movimiento por partes (segunda hoja, ahora fiel a las poses). Caracol: cabeza con antenas y corona + caparazón (rgShell). Gólem: cabeza con nido + brazo delantero (rgArm, desde el hombro; posición del brazo y cabeza ajustada a mano). Cangrejo: ojos con corona + pinza delantera (rgClaw). Partes img/cb/r/{snail,golem,crab}_*. Ya están los 7 jefes de zona con rig.
- **v440 (8/12)** — Arena: los legendarios como jefe de planeta también miraban para afuera estando quietos; ahora llevan la clase `nb` (NBOSS o LEG) y se espejan.
- **v441 (8/12)** — Arena: los 4 legendarios con movimiento por partes (sirve como jefe de planeta y en el equipo del jugador). Magmaraptor: cabeza + cola (rgTail). Glacior: cabeza + aleta de cola (rgFin). Floralux: cabeza con cuernos de flores + alas de mariposa (rgWing, aleteo). Nebulyx: cabeza + cola de galaxia (rgFin). Partes img/cb/r/{magma,glacior,floralux,nebulyx}_*. La hoja tenía filas pegadas: se cortó con límites por columna.
- **v442 (9/12)** — 📖 Cuento del día (daily.js, nuevo): botón en la pantalla de meta cumplida (envuelve goalHTML de habits.js). 14 cuentos cortos (TX). Fase es: castellano con 3-4 palabras clave en inglés {es|en} que se escuchan al tocar, "¡Lo leí!" = +5 💎. La próxima vez que cumple la meta (otro día): el MISMO cuento en inglés, 🔊 Listen, tocar una palabra muestra la traducción (GL) y 3 preguntas de comprensión; +5 💎 +5 por cada una acertada a la primera (máx +20). Después pasa al siguiente cuento. Avanza por lo que ella completa, no por calendario (si saltea un día no se pierde la versión en castellano). Estado S.dtx. Para sumar cuentos: agregar al final de TX (y palabras nuevas a GL). También: legendarios propios más grandes en la Arena (clase `lgd`, ancho 12).
- **v443 (9/12)** — Fondo de ChatGPT del mundo 38 🎨 Taller de arte (img/world_art.jpg, 720x1260) y `art:1` en WIMG. Falta el de otoño (`autumn`, mundo 39).
- **v444 (9/12)** — Fondo de ChatGPT del mundo 39 🍂 Bosque de otoño (img/world_autumn.jpg, 720x1260) y `autumn:1` en WIMG. Con esto todos los mundos con vocabulario (5–39) tienen fondo propio.

- ✅ (9/12, v457) "modo tablet": `tablet.js` cambia el meta viewport en tablets en vertical (ancho lógico ~540px) y el navegador agranda toda la app; toques y canvas siguen bien. En celular y horizontal no cambia. Antes: La app anda en tablets de 7" y 10" (probado, sin errores), pero las pantallas de menú se ven como una columna de celular en el medio; en 10" conviene agrandar y usar el ancho (camino más grande, menús en dos columnas). La Arena horizontal ya se ve bien. Hacerlo después del rediseño visual (ARTE.md).
