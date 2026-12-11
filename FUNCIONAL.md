# Zokio — Especificación funcional (para desarrolladores y socios técnicos)

> Documento funcional, no promocional. Explica **qué hace la app y con qué reglas**, para que alguien técnico entienda qué hay que construir o mantener.
> Versión del 11/12/2026, basada en la app actual (v483) y en el plan de la versión paga (`ESTADO.md`).
>
> **Cómo leerlo:** **[HOY]** = ya funciona en la app actual. **[A CONSTRUIR]** = definido para la versión paga, todavía no existe.
> Los números (gemas, precios, tiempos) son los valores actuales: se pueden ajustar sin cambiar la lógica.

---

## 0. Diferencias entre el brief y la app actual (leer primero)

El brief del producto y la app que existe hoy no coinciden en todo. Estos puntos necesitan una decisión del dueño antes de construir:

| Tema | El brief dice | La app hoy | Qué hay que decidir o construir |
|---|---|---|---|
| Audio | Pregrabado | Voz sintética del dispositivo (lee el texto en inglés en el momento) | Grabar o generar los audios fijos y empaquetarlos: palabras, frases y cuentos. Es mucho contenido. |
| Validación | Solo por opciones | Opciones, armar palabras con letras **y micrófono** (reconocimiento de voz del dispositivo) | El micrófono es opcional (siempre está el botón "Prefiero elegir"). Decidir si se saca para cumplir "sin IA". El reconocimiento de voz del navegador puede procesar el audio fuera del equipo. |
| Perfiles por edad (7-8, 9-10, 11) | Sí | No existen: hay un solo camino que se va desbloqueando por mundos | Definir qué cambia por edad: punto de partida del camino, velocidad, tipos de actividad, textos. |
| Precio | USD 10/mes hasta 3 perfiles + USD 2/mes por perfil extra | El plan anotado era USD 10 hasta 3, USD 12 hasta 5 y USD 15 hasta 20, con 14 días de prueba | Confirmar el modelo nuevo y reemplazar el anterior en la landing y en `ESTADO.md`. |
| Cristales del Caos | Da recompensas | **No da gemas**: da estrellas, monedas propias del juego y avance de niveles. Se juega gastando 🔮 | Regla actual: "los juegos de premio no dan gemas; las gemas se ganan estudiando". Confirmar que se mantiene. |
| Sin cajas sorpresa | Sí | Existen **sobres de figuritas** con contenido al azar (3 figuritas de palabras ya practicadas), comprables con gemas | No hay dinero real en juego, porque las gemas no se compran. Igual es una mecánica de azar: decidir si los sobres pasan a tener contenido fijo o a ser elegibles. |
| Sin chat | Sí | "Charla con Zokio": conversación **guionada** con la mascota (preguntas fijas y respuestas para elegir o decir) | No es chat entre personas ni texto libre. Se puede mantener; conviene llamarla "conversación guiada". |
| Informe semanal en el panel | — | La app de prueba muestra un informe interno para el dueño ("mejoras que subí", "te propongo") | En la versión paga esa tarjeta no se muestra a los padres: es solo para el dueño. |

Además, la app tiene partes que el brief no menciona: Sala de juegos (Kart, Carrera, Laberinto, Ladrillos y otros), Arena Mágica (cartas por turnos), Mi Isla (decorar), cuentos por capítulos, canciones y álbum de figuritas. Este documento no las detalla. Si van a la versión paga, necesitan su propia ficha.

---

## 1. Resumen

**En una frase:** Zokio es una app para que chicos de 7 a 11 años aprendan inglés con lecciones cortas, ganen gemas estudiando y las usen para cuidar y vestir a su mascota y abrir juegos.

**En un párrafo:** El chico avanza por un camino de "mundos" temáticos (animales, comida, escuela…). Cada parada es una lección o un juego corto de inglés de pocos minutos. Acertar da gemas 💎 y estrellas ⭐, y estudiar da cristales 🔮. Con las gemas compra mascotas, comida especial, ropa y juegos. Con los cristales juega a los juegos de premio, como el puzle Cristales del Caos. La mascota vive en la "Casa de Amigos": tiene necesidades, crece y habla en inglés. El contenido es fijo y las reglas son siempre las mismas: no hay IA, publicidad ni chat entre personas. Un panel para padres, protegido, muestra el progreso, el tiempo de uso y las palabras aprendidas, y permite fijar límites.

---

## 2. Loop principal del chico

```
Entra → ve su mascota y el camino → hace 1 parada (2-4 min) → gana 💎 ⭐ y a veces 🔮
      → cuida o viste a su mascota, compra algo o juega un juego de premio → vuelve al camino o cierra
      → al día siguiente: la mascota tiene hambre o está aburrida, hay misiones nuevas y la racha lo espera → vuelve
```

- **Qué hace:** paradas del camino (lecciones y juegos de inglés), misiones del día, repaso de palabras.
- **Cada cuánto:**
  - Meta diaria configurable (por defecto 5 paradas).
  - Tope de 2 lecciones **nuevas** por día (configurable).
  - Límite de tiempo diario (por defecto 60 min, configurable).
  - Los juegos de premio se abren recién después de 2 paradas del día: primero se aprende, después se juega.
- **Qué gana:** 💎 gemas (moneda principal), ⭐ estrellas (moneda chica y medida de nivel), 🔮 cristales (fichas para los juegos de premio), figuritas, trofeos y diplomas por nivel.
- **Por qué vuelve:**
  - La mascota necesita cuidados en tiempo real; nunca se muere.
  - La racha de días.
  - Las misiones del día.
  - El repaso espaciado le trae de vuelta las palabras.
  - Cada semana se libera un capítulo nuevo del cuento, un paisaje y un accesorio.
  - Metas de ahorro: "me faltan X 💎 para la jirafa".

---

## 3. Pantallas principales

| Pantalla | Qué se hace ahí |
|---|---|
| **Portada / "¿Quién juega?"** | [HOY] portada con el botón de empezar. [A CONSTRUIR] elegir el perfil (apodo + mascota). |
| **Camino (inicio)** | Mapa de mundos con paradas. Se ven las gemas, las estrellas, la racha y la mascota acompañante. Botones de Misiones, Tienda, Casa, Sala de juegos y Para padres. |
| **Lección / parada** | La actividad de inglés: preguntas, barra de avance y corazones. |
| **Pantalla de premio** | Resumen de la parada: gemas, estrellas, cristales y festejo. Ofrece "¿Y ahora?": cantar, cuento o seguir. |
| **Misiones de hoy** | Desafío del día (3 palabras nuevas), Repaso, Cuento, Charla con la mascota. |
| **Casa de Amigos** | La mascota: alimentar, jugar, bañar, remedio, dormir, mimos. Tienda de mascotas y acompañante de aventura. |
| **Tienda** | Ropa y accesorios para la mascota; sobres de figuritas. |
| **Sala de juegos** | Juegos de premio comprados con gemas y jugados con cristales (entre ellos, Cristales del Caos). |
| **Panel para padres** | Protegido. Progreso, tiempo, palabras y ajustes (ver punto 9). |

---

## 4. Lecciones de inglés

- **Estructura:**
  - Camino dividido en **mundos** temáticos; cada mundo tiene sus paradas.
  - Cada mundo tiene fondo y tema propios, sin repetir.
  - Se desbloquea el mundo siguiente al terminar el anterior.
- **Duración:** cada parada dura 2 a 4 minutos.
- **Tipos de actividad** (todas con respuesta fija y validación por regla):
  - Escuchá y tocá: la voz dice una palabra y se toca el dibujo correcto entre 4. Tiene un botón 🐢 para oírla más lento.
  - Elegir la traducción o el dibujo correcto.
  - ✍️ Escribila: armar la palabra con letras dadas.
  - Armá la frase: ordenar palabras.
  - 🧩 Completá la frase.
  - Memotest: palabra ↔ dibujo.
  - 🎨 Pintá: "Color the star yellow".
  - Juegos de lección que rotan: ¿Dónde está? (in/on/under), ¿Qué falta?, ¿Iguales o distintas? (sonidos), Sombras, Poción (ordenar), Linterna, Zoom, Camino de palabras.
  - ¡Hablá!: decir la palabra con el micrófono. Es opcional; ver el punto 0.
- **Progresión:**
  - Primero se reconoce la palabra (escuchar y elegir) y al final se produce (escribirla o decirla).
  - **Repaso espaciado:** cada palabra vuelve a los 1, 3, 7, 21 y 60 días. Si se falla, retrocede 2 pasos.
  - Una palabra es "firme" cuando se recordó después de 7 o más días.
  - Hasta 2 palabras para repasar se mezclan en cada lección.
- **Errores:** no castigan. Se pierde un corazón y la pregunta errada vuelve al final.
- **Recompensas:**
  - Lección completa: 10, 15 o 20 💎 según los aciertos; perfecta: 30 💎.
  - Juego de parada sin errores: 18 💎.
  - Palabra difícil acertada: +5 💎 (máximo 10 por día).
  - Estrellas ⭐ según el desempeño.
  - 1 🔮 cada 3 paradas, más 2 🔮 al cumplir la meta del día.
  - Meta diaria cumplida: +20 💎 y un día más de racha.
  - Cada misión del día: 15 💎; las 3 misiones: un sobre de figuritas.
  - Al terminar un nivel: diploma imprimible.

---

## 5. Gemas 💎

- **Cómo se ganan:** solo estudiando (punto 4), más desafíos semanales y metas de estrellas. **No se compran con dinero.** Los juegos de premio no dan gemas.
- **En qué se gastan:**

| Qué | Precio aproximado |
|---|---|
| Mascotas nuevas | 150 a 1.100 💎 las comunes; 2.500 a 3.000 las especiales (además, conquistar su mundo); 5.000 las "de otro planeta" (además, conquistar 5, 10, 15 o 20 mundos) |
| Ropa y accesorios de la mascota | Precio por ítem (34+ accesorios en 4 lugares: cabeza, cara, cuello, mano) |
| Juegos de la Sala de juegos | 400 a 5.000 💎, se compran una sola vez |
| Veterinario | 25 💎 (jarabe y pastilla se pagan con ⭐) |
| Sobres de figuritas | 25 💎 (ver el punto 0 sobre el azar) |

- **Estrellas ⭐:** moneda chica para comida especial (1 a 3 ⭐) y remedios. Gastarlas no baja el nivel.
- **Cristales 🔮:** no se compran. Se ganan estudiando, con un máximo de 5 acumulados (configurable o apagable desde el panel), y cada partida de un juego de premio gasta 1.
- **Sin tope de gemas.** Sin pase activo se siguen acumulando para cuando haya pase.

---

## 6. Mascota (Casa de Amigos)

- **Adopción:** Zokio, el zorro, es gratis. El resto se compra con gemas. Algunas llegan en huevo, que se abre con 4 toques.
- **Etapas:** Huevo (solo algunas) → Bebé → Chiquito (25 cuidados) → Grande (70 cuidados). Cada etapa tiene su propio dibujo y crece de tamaño.
- **5 necesidades que bajan con el tiempo real:** hambre, diversión, limpieza, energía y cariño. Además, cada 4 horas hace caca y hay que limpiarla.
- **Acciones:**
  - Comer: hay comida gratis (manzana, banana, zanahoria, leche) y comida con ⭐.
  - Jugar.
  - Bañar.
  - Dormir.
  - Mimos: tocarla. Cuentan para crecer, hasta 3 por día.
  - 4 acciones en el día dan +15 💎.
- **Enfermedad:** aparece sobre todo si se la descuida. Se ve pálida, dice "I feel sick" y no juega. Se cura con jarabe, pastilla o veterinario. **Nunca se muere.**
- **Habla en inglés:** cada tanto dice frases en inglés con traducción, según lo que necesita ("I am hungry!") o según su personalidad.
- **Accesorios:** uno por lugar (cabeza, cara, cuello, mano), comprados en la tienda. Se ven en la Casa y en el camino.
- **Graduación:** 7 días después de ser Grande puede "despedirse" si el chico quiere; es opcional. Queda en el muro "Amigos que crecieron" y manda postales en inglés.
- **Conexión con las lecciones:**
  - Las gemas para cuidarla y vestirla salen de estudiar.
  - Se puede elegir como "compañera de aventura": reemplaza a Zokio en el camino y festeja los premios.
  - Protagoniza los cuentos por capítulos.
  - La conversación guiada es con ella.
  - El cuento antes de dormir le sube el cariño y la energía.

---

## 7. Puzle "Cristales del Caos"

Juego de premio de la Sala de juegos. Se compra una vez con gemas y cada 🔮 alcanza para 3 partidas.

- **Tablero:** 8×8 cristales de 5 colores (red, blue, green, yellow, purple).
- **Intercambio táctil:** se desliza el dedo para cambiar 2 cristales vecinos. Solo vale si se forman 3 o más iguales en línea; si no, vuelven a su lugar.
- **Combinaciones:**
  - 3 en línea: se rompen.
  - 4 en línea: cristal de **línea** (rompe su fila o su columna).
  - Forma de L o de T: **bomba** 3×3.
  - 5 en línea: **prisma** (rompe todo un color).
  - Dos especiales combinados entre sí: efecto mayor.
- **Mecánicas propias:**
  - **Gravedad dinámica:** 4 botones cambian hacia dónde caen los cristales.
  - **Portales conectados:** lo que entra por uno sale por su pareja.
  - **Medidor de Caos:** se carga jugando y dispara una secuencia especial.
- **Obstáculos con resistencia:** hielo, caja mágica, cadenas y roca. Se van viendo dañados.
- **Objetivos por nivel:** juntar X cristales de un color, llevar algo al portal, destruir obstáculos, crear especiales, cargar el caos o vencer al guardián.
- **Inglés:** cada objetivo se dice y se muestra en inglés, con colores y números (por ejemplo: juntar doce cristales azules).
- **Poderes:** rayo (una fila o columna), bomba 3×3, arcoíris (un color) y doble estrella (fila y columna). Se toca el poder y después el cristal.
- **Niveles:** 7 mundos de 10 niveles; el nivel 10 de cada mundo es el **guardián**.
- **Recompensas:** 1 a 3 estrellas por nivel, monedas **propias del juego** (no son gemas de la app), récord y avance al nivel siguiente.
- **Sin jugadas posibles:** el tablero se mezcla solo.

---

## 8. Perfiles familiares [A CONSTRUIR]

- **Cuenta del adulto:** email o Google. Es la única cuenta con datos de contacto.
- **Perfiles de chicos** con pantalla "¿Quién juega?": cada perfil tiene **apodo y mascota**, sin email, fotos ni apellido. Es la forma de que los chicos no tengan que poner datos personales.
- **Plan familiar:** USD 10/mes incluye hasta 3 perfiles; cada perfil extra cuesta USD 2/mes (a confirmar, ver el punto 0).
- **Progreso separado por perfil:** camino, gemas, mascotas, palabras y racha son independientes. Se guarda en la nube y funciona sin internet: sincroniza cuando vuelve la conexión.
- **Edad del perfil:** 7-8, 9-10 u 11. Define el punto de partida y el ritmo; falta definir qué cambia exactamente (ver el punto 0).
- **Sin pase activo** (después de la prueba o con el pase vencido):
  - Puede repetir los mundos ya hechos.
  - Hace hasta 5 paradas por día.
  - Sigue cuidando a su mascota.
  - No puede comprar nada nuevo.
  - El progreso queda congelado hasta que se pague.
- **Pago:** Ualá Bis (Argentina) con activación del pase; no hay cobro automático.

---

## 9. Panel para padres

- **Acceso:** [HOY] protegido con una multiplicación. [A CONSTRUIR] un PIN del adulto.
- **Qué ve:**
  - Mundo y parada actual, racha y % de aciertos.
  - Gráfico de actividad de 14 días.
  - Tiempo de uso: estudio contra juego.
  - Palabras firmes, nuevas de la semana, para repasar hoy y flojas.
  - Palabras que más le cuestan, con su audio.
  - Misiones cumplidas en la semana.
  - Uso de la conversación guiada: respuestas dichas en voz alta contra tocadas.
  - Trofeos y diplomas.
- **Qué puede ajustar:**
  - Meta diaria (3, 5, 8 o 10 paradas).
  - Límite de tiempo diario (30, 45, 60, 90 min o sin límite), con la opción de dar +30 min en el momento.
  - Tope de lecciones nuevas por día.
  - Cristales: cuántos se acumulan o apagarlos.
  - Empezar de cero.
- **Qué NO ve:**
  - Grabaciones de voz: no se guardan.
  - Conversaciones libres: no existen.
  - Ubicación.
  - Datos de otros chicos o familias.
- **A CONSTRUIR:**
  - Buzón "Escribinos" para hablar con el equipo.
  - Aviso "lleva X días sin aprender palabras nuevas".

---

## 10. Reglas de negocio y límites

1. **Sin IA en la experiencia del chico.** Todo el contenido (palabras, frases, cuentos, respuestas de la mascota) está escrito de antemano. Las respuestas se validan comparando con la respuesta correcta. Ver el punto 0 sobre voz sintética y micrófono.
2. **Sin publicidad** y sin herramientas de terceros de publicidad o rastreo.
3. **Sin chat.** No hay comunicación entre usuarios ni texto libre hacia la app. La conversación con la mascota es guionada.
4. **Sin cajas sorpresa pagas ni azar pagado.** Las gemas solo se ganan estudiando: no hay forma de cambiar dinero por gemas, cristales ni sorpresas. Ver el punto 0 sobre los sobres de figuritas.
5. **Las gemas se ganan estudiando; los juegos de premio no dan gemas.** Su premio es avanzar dentro del juego.
6. **Primero aprender, después jugar.** La Sala se abre después de 2 paradas del día, los cristales vienen del estudio y hay límites diarios configurables.
7. **Errores sin castigo** y **mascota que nunca muere.**
8. **Datos mínimos del chico:** solo apodo, edad aproximada y progreso. Nunca nombre real, fotos, escuela ni ubicación.
9. **Contenido nuevo primero en el canal de prueba**, antes de publicarlo para los clientes.

---

## 11. Diagrama del flujo

```
[Abrir app]
    │
    ▼
[¿Quién juega?] ──(adulto)──► [Panel para padres 🔒]
    │
    ▼
[Camino de mundos] ◄────────────────────────────────┐
    │                                                │
    ├──► [Parada: lección o juego de inglés 2-4 min] │
    │         │                                      │
    │         ▼                                      │
    │    [Premio: 💎 ⭐ 🔮 · racha · misiones]        │
    │         │                                      │
    │         ├──► [Casa: cuidar / vestir mascota] ──┤
    │         ├──► [Tienda: ropa · mascotas] ────────┤
    │         └──► [Sala: Cristales del Caos (🔮)] ──┤
    │                                                │
    └──► [Misiones: repaso · cuento · charla] ───────┘
    │
    ▼
[Meta del día cumplida / límite de tiempo] → "See you tomorrow!" → al día siguiente la mascota y la racha lo esperan
```

---

## 12. Glosario

- **Mundo:** grupo temático de paradas (por ejemplo, Animales). Se desbloquean en orden.
- **Parada:** una actividad corta del camino (lección o juego de inglés).
- **💎 Gemas:** moneda principal. Se gana estudiando y se gasta en mascotas, ropa y juegos.
- **⭐ Estrellas:** moneda chica (comida especial, remedios) y medida del nivel.
- **🔮 Cristales:** fichas para jugar los juegos de premio. Se ganan estudiando.
- **Racha:** días seguidos cumpliendo la meta diaria.
- **Meta diaria:** cantidad de paradas por día que fija el adulto.
- **Repaso espaciado:** sistema que vuelve a preguntar cada palabra a los 1, 3, 7, 21 y 60 días.
- **Palabra firme:** palabra recordada después de 7 o más días.
- **Casa de Amigos:** pantalla donde vive y se cuida la mascota.
- **Compañero de aventura:** la mascota elegida para acompañar al chico en el camino.
- **Graduación:** despedida opcional de una mascota que ya creció.
- **Sala de juegos:** sección con los juegos de premio (se compran con gemas y se juegan con cristales).
- **Pase:** suscripción activa de la familia. Sin pase, la app funciona en modo limitado.
- **Perfil:** cada chico dentro de la cuenta familiar, con su propio progreso.
- **Canal de prueba / estable:** versión donde se prueba lo nuevo / versión que usan los clientes.
- **PWA:** app web que se instala en el teléfono como una app común y funciona sin internet.
