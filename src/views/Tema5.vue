<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Métodos de nivelación

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p La nivelación topográfica permite determinar la diferencia de altura entre dos o más puntos del terreno. En una finca, esta información ayuda a definir la pendiente de un canal, localizar puntos de igual cota en una ladera o conocer cuánto cambia el relieve dentro de un lote arrocero. Los desniveles medidos también sirven de base para elaborar perfiles y planear las labores de adecuación del terreno.
        .bg-2.p-4
          p.mb-0 La elección del método depende de la precisión requerida y de las condiciones del sitio. Un nivel óptico permite medir desniveles a lo largo de un canal si existe visibilidad entre el instrumento y la mira. Un receptor GNSS puede facilitar la toma de puntos distribuidos en un lote abierto. Para trazar una curva a nivel en una ladera, un instrumento manual puede ser suficiente si cumple la tolerancia del trabajo.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t5/foto-1.png" style="width: 396px").m-auto

    separador

    #t_5_1.titulo-segundo.color-acento-contenido
      h2 5.1 Nivelación con sistemas ópticos: concepto, partes y configuración

    .row.align-items-start(data-aos="fade-down")
      .col-lg-3.mb-4.mb-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t5/foto-2.png" style="width: 292px").m-auto
      .col-lg-9
        .row.align-items-start
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-1.svg" style="width: 84px")
          .col
            p.mb-0 La nivelación geométrica o diferencial utiliza una línea de mira horizontal para determinar el desnivel entre dos puntos. El instrumento se instala sobre un trípode y la mira graduada se coloca verticalmente sobre cada punto. La lectura indica la altura de la línea de mira sobre la base de la mira. Al comparar dos lecturas tomadas desde la misma estación, se obtiene la diferencia de altura entre los puntos.
        .cajon.color-primario.p-4.mt-4
          p.mb-0 En un nivel óptico automático, el operador observa la graduación a través del anteojo. El compensador ayuda a mantener horizontal la línea de mira dentro del margen de funcionamiento del instrumento. En un nivel digital, el equipo obtiene la lectura de forma electrónica a partir de una mira compatible con código de barras. En ambos casos, una instalación estable y una mira colocada verticalmente son condiciones para obtener lecturas confiables.
        p.mt-4.mb-0 La siguiente tabla relaciona las partes y los accesorios del nivel óptico con su función durante la medición. También indica qué comprobar en campo y qué problema puede presentarse si algún elemento queda mal ajustado:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 10.
          span Partes y accesorios del nivel óptico y su verificación en campo
        .tabla-a.tabla--cf10.tabla--4col-c.color-acento-contenido
          table
            thead
              tr
                th Parte o accesorio
                th Función
                th Comprobación en campo
                th Problema que ayuda a detectar
            tbody
              tr
                td Anteojo y retículo.
                td El anteojo amplía la imagen de la mira. El hilo horizontal del retículo indica el punto donde se toma la lectura.
                td Confirmar que el hilo horizontal y las graduaciones de la mira se distingan con claridad.
                td Lectura tomada en una graduación equivocada.
              tr
                td Ocular y mando de enfoque.
                td El ocular enfoca el retículo y el mando de enfoque ajusta la nitidez de la mira.
                td Mover ligeramente el ojo frente al ocular. El hilo debe mantenerse sobre la misma graduación.
                td Paralaje, es decir, desplazamiento aparente del hilo sobre la mira.
              tr
                td Burbuja circular y tornillos nivelantes.
                td Permiten colocar el instrumento en la posición inicial requerida para que funcione el compensador.
                td Centrar la burbuja y comprobar que permanezca centrada antes de iniciar las lecturas.
                td Inclinación del instrumento fuera del margen de funcionamiento del compensador.
              tr
                td Compensador.
                td Mantiene horizontal la línea de mira dentro de su margen de funcionamiento.
                td Verificar su respuesta según el manual del equipo y comprobar que la imagen se estabilice antes de leer.
                td Línea de mira inestable o inclinada.
              tr
                td Tornillo de movimiento horizontal fino.
                td Permite orientar el anteojo hacia el centro de la mira mediante pequeños ajustes.
                td Confirmar que la mira quede centrada en el campo visual y que el mando se mueva con suavidad.
                td Dificultad para apuntar con precisión a la mira.
              tr
                td Trípode.
                td Sostiene el nivel y mantiene estable su posición durante las observaciones.
                td Comprobar que las patas estén firmes, los seguros ajustados y el instrumento bien fijado al cabezal.
                td Desplazamiento del instrumento entre una lectura y otra.
              tr
                td Mira graduada.
                td Proporciona la escala para medir la distancia vertical entre el punto de apoyo y la línea de mira.
                td Apoyar la base sobre la marca exacta del terreno y mantener la mira vertical durante la lectura.
                td Lectura alterada por inclinación de la mira o por apoyarla fuera del punto.

    p.mt-4(data-aos="fade-down") Para configurar el equipo, primero se fija el nivel al trípode y se centra la burbuja circular con los tornillos nivelantes. Después, se enfoca el retículo con el ocular y se ajusta el enfoque de la mira. Si durante la comprobación se detecta paralaje, se revisa el enfoque hasta que el retículo se mantenga sobre la misma graduación al mover ligeramente el ojo.

    separador

    #t_5_2.titulo-segundo.color-acento-contenido
      h2 5.2 Operación, calibración y aplicaciones de la nivelación óptica

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p La vista atrás (VA) es la lectura tomada sobre un punto de cota conocida o previamente determinada. Esta lectura se suma a la cota del punto para obtener la altura de colimación, que es la cota de la línea de mira horizontal. La vista adelante (VD) es la lectura tomada sobre el punto cuya cota se desea determinar antes de cambiar de estación o finalizar el recorrido. Para calcular esa cota, se resta la vista adelante de la altura de colimación.
        .bg-2.r-10.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t5/icono-2.svg" style="width: 84px")
            .col
              p.mb-0 Cuando el recorrido requiere mover el instrumento, se utiliza un punto de cambio. Desde la primera estación, ese punto recibe una vista adelante. Desde la segunda, recibe una vista atrás. Mantener la misma marca de apoyo de la mira permite trasladar la referencia vertical entre las estaciones y continuar el cálculo.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t5/foto-3.png" style="width: 396px").m-auto

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t5/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Paso a paso para calcular cotas en una nivelación compuesta

    p(data-aos="fade-down") El siguiente ejemplo comienza en el banco de nivel BM-1, de cota 100,000 m. El objetivo es determinar la cota del punto P mediante dos estaciones y un punto de cambio identificado como PC-1:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-2.r-10.p-4
          ol.lista-ol--cuadro.lista-ol--bloque.lista-ol--separador.mb-0
            li
              .lista-ol--cuadro__vineta
                span 1
              div
                p.mb-0
                  b Calcular la altura de colimación de la primera estación
                p.mb-0 Sumar a la cota de BM-1 la vista atrás de 1,425 m. La altura de colimación es 101,425 m.
            li
              .lista-ol--cuadro__vineta
                span 2
              div
                p.mb-0
                  b Determinar la cota del punto de cambio
                p.mb-0 Restar de 101,425 m la vista adelante de 0,980 m. La cota de PC-1 es 100,445 m.
            li
              .lista-ol--cuadro__vineta
                span 3
              div
                p.mb-0
                  b Trasladar la referencia a la segunda estación
                p.mb-0 Tomar una vista atrás de 1,610 m sobre PC-1 y sumarla a su cota. La nueva altura de colimación es 102,055 m.
            li
              .lista-ol--cuadro__vineta
                span 4
              div
                p.mb-0
                  b Calcular la cota del punto final
                p.mb-0 Restar de 102,055 m la vista adelante de 2,035 m. La cota de P es 100,020 m.

    p.mt-4(data-aos="fade-down") La siguiente figura muestra cómo se distribuyen las lecturas en las dos estaciones. En el centro se entiende que PC-1 recibe una vista adelante desde la primera estación y una vista atrás desde la segunda:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 8.
          span Lecturas de mira en una nivelación geométrica compuesta
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t5/figura-8-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t5/figura-8.svg" alt="Figura 8 que muestra dos estaciones de nivelación. El recorrido comienza en BM-1, pasa por el punto de cambio PC-1 y termina en P, cuya cota calculada es de 100,020 m.").w-100

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t5/foto-4.png" style="width: 396px").m-auto
      .col-lg-8
        p
          b La comprobación aritmética
          |  consiste en restar la suma de las vistas adelante de la suma de las vistas atrás. En este caso, 3,035 m − 3,015 m = +0,020 m, que coincide con la diferencia entre las cotas de P y BM-1. El resultado confirma que las operaciones son coherentes entre sí. Para comprobar el cierre del levantamiento, se termina en un punto de cota conocida o se retorna al punto de partida y se compara la diferencia con la tolerancia del proyecto.
        .bg-2.p-4
          p.mb-0
            b La prueba de las dos estacas
            |  permite verificar si existe un error de colimación. Se mide el desnivel entre dos puntos colocando primero el instrumento aproximadamente a igual distancia de ambos. Después, se repite la medición desde una posición más cercana a uno de los puntos. Si la diferencia supera el límite establecido para el equipo o el procedimiento, se revisa el instrumento según las instrucciones del fabricante. Esta verificación es pertinente antes de trabajos como el levantamiento de perfiles de riego o el control de cotas durante la construcción de un drenaje.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t5/icono-3.svg" style="width: 84px")
            .col
              p
                b Ejemplo de nivelación compuesta
              p.mb-0 BM-1, cota 100,000. Estación 1: vista atrás en BM-1 = 1,425; vista adelante en punto de cambio PC-1 = 0,980. Altura del instrumento = 100,000 + 1,425 = 101,425. Cota de PC-1 = 101,425 − 0,980 = 100,445. Estación 2: vista atrás en PC-1 = 1,610; vista adelante en P = 2,035. Altura del instrumento = 100,445 + 1,610 = 102,055. Cota de P = 102,055 − 2,035 = 100,020. Comprobación: suma de vistas atrás (3,035) − suma de vistas adelante (3,015) = 0,020, igual a la diferencia entre la cota final y la inicial.

    separador

    #t_5_3.titulo-segundo.color-acento-contenido
      h2 5.3 Nivelación con GNSS: concepto, configuración y operación

    p(data-aos="fade-down") La nivelación con GNSS permite determinar alturas y desniveles a partir de posiciones obtenidas por satélite. El procesamiento GNSS proporciona una altura elipsoidal, mientras que la controladora puede mostrar una altura convertida si se ha configurado el modelo vertical correspondiente. Antes de comparar una lectura GNSS con una cota obtenida mediante nivelación óptica, se debe comprobar que ambas correspondan a una referencia vertical compatible.
    p(data-aos="fade-down") La configuración y la operación en campo requieren verificar los siguientes aspectos:

    .tarjeta--container.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-referencia.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Sistema de referencia
        p.mb-0 Definir en la controladora el sistema de coordenadas, las unidades y la referencia vertical que se utilizará para reportar las alturas.
      .col-md.tarjeta.bg-3.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-correcciones.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Recepción de correcciones
        p.mb-0 Configurar la base propia o el acceso a la red de referencia, según la modalidad de trabajo. Cuando se instala una base propia, comprobar sus coordenadas y registrar la altura de la antena.
      .col-md.tarjeta.bg-4.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-antena.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Posición de la antena móvil
        p.mb-0 Mantener el bastón vertical sobre el punto y registrar la altura de antena según el procedimiento del equipo.
      .col-md.tarjeta.bg-8.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t5/icono-calidad.svg" style="width: 98px")
        p.text-center(style="font-size: 1.125em")
          b Calidad de la observación
        p.mb-0 Cuando se trabaja en RTK, revisar el estado de la solución y los indicadores de calidad. Comprobar las alturas sobre un punto conocido al iniciar el trabajo y repetir la verificación si se pierde o se restablece la recepción de correcciones.

    p.mt-4(data-aos="fade-down") En un lote abierto, el GNSS permite levantar una cuadrícula sin mantener una visual directa entre la base y el receptor móvil. Si una parte del recorrido pasa bajo árboles o junto a construcciones y las alturas obtenidas quedan fuera de la tolerancia del trabajo, se puede completar esa zona con nivelación óptica, vinculando las mediciones a la misma referencia vertical.

    separador

    #t_5_4.titulo-segundo.color-acento-contenido
      h2 5.4 Nivelación con sistemas manuales: concepto y partes

    p(data-aos="fade-down") Los sistemas manuales utilizan principios físicos como la verticalidad de una plomada, el equilibrio del agua en vasos comunicantes o la posición de una burbuja. Son útiles en recorridos cortos y trabajos agrícolas locales, como el trazado de curvas a nivel o la verificación de pequeños desniveles. Su elección depende de la precisión requerida y de la forma en que se apoyan o leen los instrumentos en el terreno.
    p(data-aos="fade-down") Los siguientes instrumentos permiten reconocer qué elemento actúa como referencia en cada sistema manual:

    .row.justify-content-center.mt-4
      .col-lg-10
        ImagenInfografica.img-infografica--cf10.color-acento-contenido.d-none.d-md-block
          template(v-slot:imagen)
            figure
              img(src="@/assets/curso/temas/t5/infografica.svg" alt="").w-100
          .tarjeta.color-secundario.p-3(x="20.8%" y="70.9%" numero="+")
            .h5.mb-2 Agronivel o aparato A
            p.mb-0 Está formado por dos patas de igual longitud, un travesaño y una plomada suspendida desde el vértice. Cuando el hilo coincide con la marca de nivel, los puntos donde se apoyan las patas están aproximadamente a la misma altura.
          .tarjeta.color-secundario.p-3(x="43.4%" y="32.7%" numero="+")
            .h5.mb-2 Nivel de manguera
            p.mb-0 Utiliza una manguera transparente con agua y dos extremos abiertos al aire, que pueden sujetarse a reglas graduadas. Cuando el agua se estabiliza, las superficies libres de ambos extremos quedan a la misma altura. La diferencia entre las lecturas tomadas desde referencias identificadas permite obtener el desnivel.
          .tarjeta.color-secundario.p-3(x="61.6%" y="69.9%" numero="+")
            .h5.mb-2 Nivel de caballete
            p.mb-0 Está formado por un travesaño rígido con apoyos y un nivel de burbuja. Permite comprobar si los extremos del instrumento se encuentran a la misma altura o establecer una inclinación cuando el aparato ha sido preparado para ese fin.
          .tarjeta.color-secundario.p-3(x="84.1%" y="32.3%" numero="+")
            .h5.mb-2 Clinómetro
            p.mb-0 Mide el ángulo de inclinación de una visual. Si se controla la altura de observación en ambos extremos, ese ángulo permite calcular la pendiente del tramo.
        figure.d-md-none
          img(src="@/assets/curso/temas/t5/infografica-m.svg" alt="Los cuatro instrumentos manuales de nivelación: el agronivel o aparato A, el nivel de manguera, el nivel de caballete y el clinómetro.").w-100

    separador

    #t_5_5.titulo-segundo.color-acento-contenido
      h2 5.5 Calibración, operación y aplicaciones de los sistemas manuales

    p(data-aos="fade-down") Para calibrar el agronivel, se apoyan sus patas sobre dos puntos firmes y se marca en el travesaño la posición del hilo de la plomada. Luego se invierte el aparato, colocando cada pata en el punto que ocupaba la otra, y se marca la nueva posición del hilo. El punto medio entre ambas marcas corresponde a la referencia de nivel. Si el agronivel se golpea o cambia la posición de sus piezas, conviene comprobar nuevamente esa marca antes de usarlo.

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/foto-5.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Para trazar una curva a nivel, se coloca una pata del agronivel junto a la estaca de inicio y se desplaza la otra hasta que el hilo coincida con la marca de nivel. Se señala el nuevo punto con una estaca y se toma esa posición como referencia para el siguiente tramo. La sucesión de puntos de altura similar permite orientar la ubicación de barreras vivas o labores siguiendo el contorno de la ladera. Si se corrige algún quiebre del trazado, conviene verificar nuevamente la altura de los puntos ajustados.

    p.mt-4(data-aos="fade-down") En el nivel de manguera, antes de medir se comprueba que el conducto esté libre de dobleces y burbujas, que ambos extremos estén abiertos y que las reglas se mantengan verticales. La lectura se toma cuando el agua deja de oscilar. Ambas reglas deben medir desde la misma clase de referencia, como el suelo en cada punto.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t5/icono-4.svg" style="width: 84px")
            .col
              p
                b Ejemplo de cálculo de pendiente con nivel de manguera
              p.mb-0 Dos puntos, A y B, están separados por una distancia horizontal de 20,00 m. Al estabilizarse el agua, la lectura es de 1,35 m sobre el suelo en A y 0,95 m sobre el suelo en B.

    p.mt-4(data-aos="fade-down") La siguiente figura muestra cómo se toman las dos lecturas desde el suelo hasta la superficie del agua. Como el agua alcanza la misma altura en ambos extremos de la manguera, la diferencia entre las lecturas permite determinar el desnivel del terreno:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 9.
          span Medición del desnivel con un nivel de manguera
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t5/figura-9-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t5/figura-9.svg" alt="Figura 9 que muestra un nivel de manguera entre dos puntos separados por 20,00 m. La superficie del agua está a la misma altura en ambos extremos. La lectura sobre el suelo es de 1,35 m en A y de 0,95 m en B.").w-100

    p.mt-4(data-aos="fade-down") Al restar 0,95 m de 1,35 m, se obtiene un desnivel de 0,40 m. El suelo de B está más alto que el de A porque la distancia entre el suelo y la superficie del agua es menor en B. La pendiente de A hacia B es (0,40 m ÷ 20,00 m) × 100 = 2 % de ascenso. En sentido contrario, es un descenso del 2 %.

    separador

    #t_5_6.titulo-segundo.color-acento-contenido
      h2 5.6 Selección del método de nivelación

    .row.align-items-start(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t5/foto-6.png" style="width: 396px").m-auto
      .col-lg-8
        .bg-6.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t5/icono-5.svg" style="width: 80px")
            .col
              p.mb-0 Para elegir un método de nivelación, primero se identifica qué información se necesita y cuál es la diferencia admisible en las cotas. Después, se revisan la extensión del área, el acceso, la cobertura vegetal y la disponibilidad de equipos. La combinación de estos criterios permite decidir cómo medir y dónde conviene realizar observaciones de comprobación.
        p.mt-4.mb-0 La siguiente tabla relaciona situaciones agrícolas con métodos de nivelación y con las condiciones que se deben verificar para aplicarlos:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 11.
          span Selección del método de nivelación según el trabajo agrícola
        .tabla-a.tabla--cf10.tabla--3col-c.color-acento-contenido
          table
            thead
              tr
                th Situación de trabajo
                th Método que puede emplearse
                th Condición que debe verificarse
            tbody
              tr
                td Levantar el perfil longitudinal de un canal de riego.
                td Nivelación geométrica con nivel óptico.
                td Visibilidad entre el nivel y la mira, puntos de cambio firmes y cierre dentro de la tolerancia.
              tr
                td Medir una cuadrícula de cotas en un lote amplio y abierto.
                td GNSS con correcciones RTK.
                td Visibilidad del cielo, recepción de correcciones y calidad vertical compatible con el proyecto.
              tr
                td Controlar la altura durante la nivelación mecanizada de un lote.
                td Nivel láser rotatorio con receptor.
                td Estabilidad del emisor y comprobación del plano láser respecto a la referencia de altura del proyecto.
              tr
                td Trazar una curva a nivel para ubicar barreras vivas en una ladera.
                td Agronivel o aparato A.
                td Verificación de la marca de nivel y apoyo firme de las patas en cada medición.
              tr
                td Medir el desnivel entre dos puntos cercanos de una acequia.
                td Nivel de manguera.
                td Agua estabilizada, reglas verticales y distancia horizontal conocida si se requiere calcular la pendiente.

    p.mt-4(data-aos="fade-down") Un mismo levantamiento puede combinar métodos. Por ejemplo, en un lote arrocero se puede utilizar GNSS para medir la cuadrícula y un nivel óptico para comprobar cotas en puntos de interés, como la entrada y la salida del agua. Para comparar los resultados, ambos registros deben referirse al mismo punto de control o a referencias verticales vinculadas entre sí.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5
          .row.g-0.align-items-stretch
            .col-auto
              img(src="@/assets/curso/temas/t5/panel-reflexionar.svg" style="width: 84px").h-100
            .col
              .p-4
                p
                  b Para reflexionar
                p.mb-0 Conviene preguntarse por qué el agronivel, un instrumento tan sencillo, sigue siendo tan útil en las laderas de Colombia. Su valor está en que pone la topografía básica en manos de los agricultores.

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
