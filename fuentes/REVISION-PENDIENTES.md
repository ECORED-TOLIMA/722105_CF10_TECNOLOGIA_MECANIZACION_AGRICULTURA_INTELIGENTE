# Revisión — puntos pendientes y decisiones tomadas

Cada punto es una decisión que tomé con el XD, el PDF y los DOCX delante, con su motivo, para
que se pueda revertir si el criterio es otro. Lo que falta de las fuentes también está aquí.

---

## 1. Los dos videos no tienen URL

El artboard `Introduccion` dibuja un marcador azul de 1228x580 con el rótulo **«Espacio para
video»**, y el 3.6 trae otro igual. El DI remite a dos guiones:

- `722105_CF10_Guion_Introduccion_Video` — está en `fuentes/`.
- `722105_CF10_Guion_TEC_Video_01` — **no está en `fuentes/`**.

Los dos son el **guion**, no el enlace.

**Qué hice:** dejar en los dos sitios el `iframe` que trae el andamio del cliente (el del
«Cronograma para el plan BPG»), que es un marcador visible, para no inventar una URL.
**Qué falta:** los dos identificadores de YouTube y el guion del video técnico.

---

## 2. `722105_CF10_CFA.pdf` no está en las fuentes

La entrada **«Descargar PDF»** del menú apunta a `downloads/722105_CF10_CFA.pdf`, que es la
convención de la casa (en el componente anterior del mismo programa el menú apunta a su
`_CFA.pdf`, no a un `dist.pdf`). El archivo lo entrega el cliente y todavía no ha llegado.

El **anexo de la síntesis sí está**: `public/downloads/Sintesis.pdf` llegó con el andamio, lo
produjo Adobe XD y su título es el de este componente, así que no se ha tocado.

---

## 3. ⚠️ El párrafo de la Síntesis es de OTRO componente

El apartado **D. SÍNTESIS** del `_DI.docx` dice:

> «El componente formativo aborda **el procesamiento, la validación y la mejora** del
> levantamiento topográfico…»

Eso describe el componente **siguiente**, no éste, que es **la planeación y la ejecución**. El
artboard `Sintesis` reproduce el mismo párrafo, así que el error viene del instruccional y pasó
al diseño. El propio DI se contradice: el comentario de Word anclado al 5.6 describe el mapa
como «la **planeación y ejecución** del levantamiento topográfico … en cinco temas que abarcan
la geometría y trigonometría…», que sí es éste, y el mapa conceptual dibuja los cinco temas de
este componente.

**Qué hice:** reproducir el párrafo **tal cual lo traen el DI y el XD** —el contenido no se
inventa— y usar el texto del comentario de Word como `alt` del mapa, que sí describe lo que se
ve.
**Qué falta:** corregir el apartado D del DI y el párrafo del artboard.

---

## 4. Las expresiones `\(h\)`, `\(N\)`, `\(A_z\)` salen literales

En el Tema 3 (3.2, 3.5 y la Tabla 7) el texto trae marcas de fórmula de LaTeX sin convertir:
`\(h\)`, `\(H \approx h - N\)`, `\(A_z\)`, `\((180°-A_z)\)`. **Están así en los tres sitios**:
en el `_DI.docx`, en el `.xd` y en el PDF de diseño.

**Qué hice:** reproducirlas literalmente, que es la regla para las erratas de la fuente.
**Qué falta:** decidir cómo deben leerse (`h`, `H ≈ h − N`, `Az`, `180° − Az`) y corregirlas en
el DI y en el XD.

---

## 5. Las referencias bibliográficas no traen enlace

El `_DI.docx` no tiene ni un solo hipervínculo en el apartado G: las diez referencias son texto
plano. Van con `link: ''`, que es lo que el componente `Referencias.vue` espera para no pintar
el ancla.

**Nota de formato:** el DOCX tampoco marca en cursiva los títulos de las obras. Los he puesto en
`<em>` porque es la convención de la casa en lo ya entregado y porque APA pide cursiva en el
título.

---

## 6. Las imágenes de la actividad didáctica

El `.xd` no trae mesa de trabajo de la actividad y el `_AD.docx` no incluye imágenes. El andamio
traía diez archivos `imagen1..10.png` que son de otro curso y además venían **duplicados**
(cinco imágenes distintas repartidas en diez archivos).

**Qué hice:** construir las **diez** imágenes (una por pregunta que el kit muestra) con el
lenguaje gráfico de este curso: el arco, las hojas, el rayado, el aro y los puntos de la
portada —exportados del propio `.xd`— y una foto distinta del curso en cada una. El guion que
las compone está en el taller (`docs/cf10-722105/gen_actividad_imgs.py`), con las cinco piezas,
para poder rehacerlas.
**Qué falta:** si el diseñador prefiere otras fotos o su propio juego de imágenes, se sustituyen.

---

## 7. Las tablas vienen vacías en el diseño

Las once tablas del curso se dibujan en el XD con las filas en blanco y un bocadillo rosa que
dice «Completar tabla con doc de instruccional». El contenido se ha tomado del `_DI.docx`.

El ancho de cada columna no se ha heredado de una tabla a otra: se ha medido en el PDF, con el
divisor dibujado y con el centro de cada encabezado. Salieron **cinco repartos distintos**
(`.tabla--3col`, `--3col-b`, `--3col-c`, `--4col`, `--4col-b`, `--4col-c`). En las tablas 3, 6,
7, 10 y 11 el XD dibuja **un solo divisor** aunque la tabla tenga tres o cuatro columnas; se ha
tomado como referencia el centro de los encabezados, que es lo único que el diseño sí fija.

---

## 8. El componente del 1.3: manda el XD, no el comentario del DI

Los comentarios de Word del `_DI.docx` indican qué componente quiere el instruccional en cada
subtema (17 en total) y se han seguido. **La única excepción es el 1.3**, donde el comentario
pide «Pestañas» y el artboard dibuja una **línea de tiempo** con badges numerados 1, 2 y 3 y la
primera abierta. Se ha maquetado lo que dibuja el XD.

---

## 9. El icono repetido del Tema 1

Las dos píldoras de tercer nivel del 1.4 llevan el mismo glifo. No es un descuido: en el XD son
el mismo nodo (`Trazado 1036301`, 28x23) dibujado dos veces.
