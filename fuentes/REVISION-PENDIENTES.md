# Revisión — puntos pendientes y decisiones tomadas

Cada punto es una decisión que tomé con el XD, el PDF y los DOCX delante, con su motivo, para
que se pueda revertir si el criterio es otro. Lo que falta de las fuentes también está aquí.

---

## 1. El video de la Introducción no tiene URL

El artboard `Introduccion` dibuja un marcador azul de 1228x580 con el rótulo **«Espacio para
video»** y el DI remite al archivo `722105_CF10_Guion_Introduccion_Video`, que es el **guion**,
no el enlace.

**Qué hice:** dejar el `iframe` que trae el andamio del cliente (el del «Cronograma para el plan
BPG»), que es un marcador visible, para no inventar una URL.
**Qué falta:** el identificador de YouTube del video de este componente.

---

## 2. `722105_CF10_CFA.pdf` no está en las fuentes

La entrada **«Descargar PDF»** del menú apunta a `downloads/722105_CF10_CFA.pdf`, que es la
convención de la casa (en el componente anterior del mismo programa el menú apunta a su
`_CFA.pdf`, no a un `dist.pdf`). El archivo lo entrega el cliente y todavía no ha llegado.

---

## 3. El texto de «D. SÍNTESIS» del DI no es de este componente

El DI dice, en su apartado D:

> «El componente formativo aborda **el procesamiento, la validación y la mejora** del
> levantamiento topográfico…»

Eso describe el componente **siguiente**. El propio DI se contradice: el comentario de Word
anclado al 5.6 describe el mapa como «la **planeación y ejecución** del levantamiento
topográfico … en cinco temas que abarcan la geometría y trigonometría…», que sí es éste.

**Qué hice:** tomar el texto de la pantalla del artboard `Sintesis` y el alt del comentario de
Word, no el apartado D del DI.
**Qué falta:** corregir el apartado D del DI.

---

## 4. Las referencias bibliográficas no traen enlace

El `_DI.docx` no tiene ni un solo hipervínculo en el apartado G: las diez referencias son texto
plano. Van con `link: ''`, que es lo que el componente `Referencias.vue` espera para no pintar
el ancla.

**Nota de formato:** el DOCX tampoco marca en cursiva los títulos de las obras. Los he puesto en
`<em>` porque es la convención de la casa en lo ya entregado (APA pide cursiva en el título) y
porque el DOCX no distingue cursivas en ningún punto del apartado.

---

## 5. Las imágenes de la actividad didáctica

El `.xd` no trae mesa de trabajo de la actividad y el `_AD.docx` no incluye imágenes.

**Qué hice:** una imagen por pregunta mostrada, construida con el lenguaje gráfico del propio
curso (ver el punto de la actividad más abajo cuando esté cerrada).
