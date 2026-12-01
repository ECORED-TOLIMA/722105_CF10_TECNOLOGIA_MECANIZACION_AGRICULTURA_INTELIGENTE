<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Geometría y trigonometría aplicadas a la topografía

    p(data-aos="fade-down") Un levantamiento topográfico empieza por decidir qué se necesita conocer del terreno y cómo se va a medir. En un lote agrícola puede ser necesario ubicar los linderos, definir el recorrido de una acequia o determinar si la pendiente permite el drenaje. La geometría ayuda a representar la forma del terreno y la trigonometría permite calcular magnitudes que no siempre se pueden medir directamente.

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t1/banner.png" style="width: 1228px").m-auto
      .col-12
        .bg-1.p-4
          p.mb-0 Las mediciones de campo adquieren utilidad cuando se organizan de modo que permitan interpretar la forma y las dimensiones del terreno. Por ejemplo, al representar un lote en un plano, las distancias horizontales permiten dibujar su contorno y las diferencias de altura ayudan a reconocer hacia dónde puede escurrir el agua. Expresar estas magnitudes en unidades compatibles facilita comparar las mediciones y utilizar los resultados para planear labores y obras agrícolas.

    separador

    #t_1_1.titulo-segundo.color-acento-contenido
      h2 1.1 Geometría: concepto, tipos y elementos básicos

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p La geometría estudia las formas, sus dimensiones y la posición de unos elementos respecto a otros. En topografía, la geometría plana permite representar un lote visto desde arriba y calcular su superficie a partir del contorno. La geometría del espacio incorpora la dimensión vertical. Por ejemplo, permite representar el perfil de una ladera o estimar el volumen de suelo que se retirará para nivelar un lote. Cuando el área de trabajo es extensa, los sistemas geodésicos utilizan modelos como el elipsoide para considerar la curvatura de la Tierra.
        p.mb-0 Para trasladar lo observado en campo a una representación del terreno, se utilizan tres elementos geométricos básicos. Cada uno cumple una función en el levantamiento:
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-1.png" style="width: 396px").m-auto

    .tarjeta--container.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-1.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-punto.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Punto
        p.mb-0 Identifica una posición. En campo puede materializarse con una estaca, un clavo o un mojón. Una esquina del lote o el inicio de una acequia se registran como puntos identificables.
      .col-md.tarjeta.bg-3.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-linea.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Línea
        p.mb-0 Describe un recorrido. La recta entre dos puntos define un alineamiento. Cuando el lindero cambia de dirección, se mide una sucesión de segmentos y se registra cada cambio.
      .col-md.tarjeta.bg-4.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-plano.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Plano
        p.mb-0 Es una superficie ideal que sirve como referencia geométrica. Al proyectar los puntos sobre un plano horizontal, se puede representar su ubicación en planta y registrar sus alturas por separado.

    p.mt-4(data-aos="fade-down") La siguiente figura muestra cómo se representan los puntos y las líneas en la vista en planta de un lote agrícola. Los puntos A, B, C y D marcan los vértices del lindero, mientras que la línea discontinua indica el eje proyectado de una acequia que atraviesa el terreno:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 1.
          span Puntos y líneas en un lote agrícola
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t1/figura-1-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t1/figura-1.svg" alt="Figura 1 que muestra la vista en planta de un lote agrícola, con cuatro vértices en el lindero (A B C D) y una línea discontinua que señala el eje proyectado de una acequia.").w-100

    separador

    #t_1_2.titulo-segundo.color-acento-contenido
      h2 1.2 Ángulos y distancias

    p(data-aos="fade-down") Un ángulo es la abertura entre dos líneas que parten de un punto común llamado vértice. En un levantamiento, la referencia desde la que se mide el ángulo determina cómo se interpreta la lectura.
    p(data-aos="fade-down") Para interpretar las mediciones de campo, conviene distinguir los dos tipos de ángulos que se utilizan para describir la dirección y la inclinación de las visuales:

    .row.justify-content-center.mt-4
      .col-lg-10
        AcordionA.acordion--cf10(tipo="b")
          .row(titulo="Ángulo horizontal")
            .col-12
              p Se mide en el plano horizontal entre dos direcciones que parten de un mismo punto. En topografía, permite determinar la abertura entre dos alineamientos tal como se verían desde arriba. Esta medición se utiliza para representar cambios de dirección en linderos, ejes de canales y recorridos de una poligonal. Para registrarla correctamente, se identifica la dirección que sirve de referencia y aquella hacia la que se realiza la segunda visual.
              .row.align-items-center.mt-4
                .col-auto
                  figure
                    img(src="@/assets/curso/temas/t1/icono-angulo.svg" style="width: 80px")
                .col
                  p.mb-0
                    b Ejemplo:
                    |  al levantar el lindero de un lote, se instala el equipo en la estaca B y se dirige una primera visual hacia la estaca A y una segunda hacia la estaca C. Si la abertura horizontal entre ambas visuales es de 110°, ese valor corresponde al ángulo interior en B, siempre que la abertura medida sea la que queda dentro del lote. Con este dato se puede representar en el plano la unión de los dos tramos del lindero.
          .row(titulo="Ángulo vertical")
            .col-12
              p Se mide en el plano vertical que contiene la línea de visión del instrumento. Cuando se toma la horizontal como referencia, el ángulo es de elevación si la visual apunta hacia arriba y de depresión si apunta hacia abajo. Algunos equipos registran el ángulo cenital, medido desde la vertical ascendente. Identificar la referencia de la lectura permite usar el ángulo correcto al calcular la distancia horizontal y el desnivel.
              .row.align-items-center.mt-4
                .col-auto
                  figure
                    img(src="@/assets/curso/temas/t1/icono-angulo-2.svg" style="width: 80px")
                .col
                  p.mb-0
                    b Ejemplo:
                    |  desde la parte baja de una ladera, el operador dirige el instrumento hacia un prisma ubicado más arriba. Si la visual forma un ángulo de 8° por encima de la horizontal, el ángulo de elevación es de 8°. Si el equipo está configurado para mostrar ángulos cenitales, esa misma visual se registra como 82°, porque la horizontal se encuentra a 90° de la vertical ascendente. Para aplicar una fórmula basada en el ángulo de elevación, se usa el valor obtenido al restar 82° de 90°.

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-9
        p Entre dos puntos de una ladera se pueden distinguir tres magnitudes. La distancia inclinada es la longitud del segmento recto entre los puntos. La distancia horizontal es la proyección de ese segmento sobre la horizontal y se utiliza para representar el tramo en planta. El desnivel es la diferencia de altura entre los puntos y su signo indica si se asciende o se desciende en el sentido del recorrido.
        .bg-2.p-4.mt-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t1/icono-1.svg" style="width: 84px")
            .col
              p.mb-0 Para visualizar la relación entre estas tres magnitudes, la siguiente figura presenta dos puntos de una ladera, A y B. Como B se encuentra por encima de A, su proyección vertical sobre la horizontal que pasa por A forma el punto C. Así, los tres puntos conforman un triángulo rectángulo en el que se distinguen la distancia inclinada, la distancia horizontal y el desnivel:
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-2.png" style="width: 292px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 2.
          span Distancias entre dos puntos de una ladera
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t1/figura-2-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t1/figura-2.svg" alt="Figura 2 que representa un triángulo rectángulo en una ladera y distingue la distancia inclinada entre A y B, la distancia horizontal entre A y C, el desnivel entre C y B y el ángulo de elevación.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t1/icono-2.svg" style="width: 84px")
            .col
              p
                b Ejemplo de reducción de una distancia inclinada
              p.mb-0 Entre dos estacas se mide una distancia inclinada de 50,00 m y un desnivel de 6,00 m. Aplicando el teorema de Pitágoras, la distancia horizontal es √(50,00² − 6,00²) = √2.464 ≈ 49,64 m. Ese es el valor que se representa en planta. Si se registraran los 50,00 m como distancia horizontal, el tramo quedaría sobredimensionado en aproximadamente 0,36 m.

    separador

    #t_1_3.titulo-segundo.color-acento-contenido
      h2 1.3 Funciones trigonométricas

    .row.align-items-start(data-aos="fade-down")
      .col-lg-3.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-3.png" style="width: 292px").m-auto
      .col-lg-9
        .bg-2.p-4
          p.mb-0 El seno, el coseno y la tangente permiten calcular una longitud a partir de un ángulo y de un lado conocido en un triángulo rectángulo. Para elegir la función, primero se identifica el ángulo de referencia y luego se determina qué lado se conoce y cuál se necesita calcular. En la figura 2, con el ángulo α medido desde la horizontal, el desnivel es el cateto opuesto, la distancia horizontal es el cateto adyacente y la distancia inclinada es la hipotenusa.
        p.mt-4.mb-0 Con esos lados identificados, las siguientes relaciones permiten elegir la función adecuada para calcular el desnivel, la distancia horizontal o la pendiente:

    .row.justify-content-center.align-items-start.mt-4
      .col-lg-7
        LineaTiempoD.linea-tiempo-d--cf10.color-acento-botones
          .row(numero="1" titulo="Seno")
            .col-12
              p Relaciona el cateto opuesto con la hipotenusa. El desnivel se obtiene al multiplicar la distancia inclinada por el seno de α.
              p.mb-0 En un levantamiento, esta operación permite calcular cuánto sube o baja la visual entre el instrumento y el prisma. Si la visual es ascendente, el resultado es positivo. Si es descendente, el resultado es negativo. Para obtener la diferencia de cotas entre los puntos del terreno, se suma la altura del instrumento sobre su punto de estación y se resta la altura del prisma sobre el punto observado.
          .row(numero="2" titulo="Coseno")
            .col-12
              p Relaciona el cateto adyacente con la hipotenusa. La distancia horizontal se obtiene al multiplicar la distancia inclinada por el coseno de α.
              p.mb-0 Este cálculo permite trasladar al plano una distancia medida sobre una visual inclinada. Si se mide un tramo de lindero en una ladera, la distancia horizontal corresponde a la separación entre sus extremos tal como se verían desde arriba. Para una misma distancia inclinada, cuanto mayor sea el ángulo de elevación o de depresión, menor será su proyección horizontal.
          .row(numero="3" titulo="Tangente")
            .col-12
              p Relaciona el cateto opuesto con el adyacente. La pendiente en porcentaje se obtiene al multiplicar la tangente de α por 100.
              p.mb-0 La pendiente porcentual indica cuántos metros sube o baja el terreno por cada 100 m de recorrido horizontal. Por ejemplo, si una acequia desciende 0,40 m en un tramo de 20 m horizontales, la pendiente es del 2 % en bajada. Esta relación también permite calcular el desnivel que debe tener un tramo cuando se conocen su longitud horizontal y la pendiente de diseño.
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-4.png" style="width: 292px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t1/icono-3.svg" style="width: 84px")
            .col
              p
                b Ejemplo a partir de una visual de campo
              p Si una visual ascendente mide 80,00 m y forma un ángulo de 5° con la horizontal, la distancia horizontal es 80,00 × cos 5° ≈ 79,70 m. El desnivel entre la altura del instrumento y el centro del prisma es 80,00 × sen 5° ≈ 6,97 m. Si el instrumento y el prisma están a la misma altura sobre sus respectivos puntos de terreno, ese desnivel también es la diferencia de cotas entre ambos puntos.
              p.mb-0 En planta, el seno y el coseno también permiten descomponer una distancia horizontal según la dirección del tramo. Si el azimut se mide en sentido horario desde el norte, el cambio hacia el este se obtiene al multiplicar la distancia horizontal por el seno del azimut, y el cambio hacia el norte, por su coseno.

    separador

    #t_1_4.titulo-segundo.color-acento-contenido
      h2 1.4 Polígonos, áreas y volúmenes

    .row.align-items-start(data-aos="fade-down")
      .col-lg-9
        p El lindero de un lote puede representarse como un polígono cuando se unen sus vértices en el orden en que se recorrieron y se conecta el último vértice con el primero. En una poligonal simple cerrada, la suma teórica de los ángulos interiores es (n − 2) × 180°, donde n es el número de vértices. Comparar este valor con la suma de las lecturas ayuda a revisar el cierre angular.
        .bg-2.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t1/icono-4.svg" style="width: 84px")
            .col
              p.mb-0 El área expresa la extensión horizontal del lote en metros cuadrados o hectáreas. El volumen expresa la cantidad de material que ocupa un espacio y se mide en metros cúbicos. En la planeación de una nivelación, el volumen sirve para estimar por separado el suelo que se retira de las zonas de corte y el que se requiere en las zonas de relleno.
        p.mt-4.mb-0 La siguiente tabla presenta tres métodos de cálculo y ejemplifica cuándo utilizar cada uno. Para elegir el método, conviene identificar qué datos se obtuvieron en campo y si se necesita calcular la superficie de un lote o estimar el volumen de suelo en un tramo:
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t1/ilustracion-1.svg" style="width: 292px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 1.
          span Métodos básicos de cálculo de áreas y volúmenes
        .tabla-a.tabla--cf10.tabla--3col.color-acento-contenido
          table
            thead
              tr
                th Datos disponibles
                th Método de cálculo
                th Aplicación agrícola
            tbody
              tr
                td Base y altura de cada triángulo.
                td Dividir el lote en triángulos, calcular base × altura ÷ 2 para cada uno y sumar las áreas.
                td Estimar el área de un lote cuyo croquis se puede descomponer en figuras simples.
              tr
                td Coordenadas planas de los vértices.
                td Aplicar la fórmula de Gauss con los vértices consecutivos y cerrar el recorrido con el primer punto.
                td Calcular el área de un lindero irregular levantado con estación total o GNSS.
              tr
                td Área de dos secciones y distancia entre ellas.
                td Promediar las áreas de las secciones y multiplicar por la distancia que las separa.
                td Estimar el volumen de corte de un tramo de canal con secciones transversales.

    .row.align-items-start.mt-5(data-aos="fade-down")
      .col-lg-9
        .titulo-tercer-nivel
          .titulo-tercer-nivel__icono
            img(src="@/assets/curso/temas/t1/icono-pill.svg")
          .titulo-tercer-nivel__texto
            h3 Cálculo del área de un lote por coordenadas
        .bg-2.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t1/icono-5.svg" style="width: 84px")
            .col
              p.mb-0 Se recorren en orden los vértices A (0, 0), B (200, 0), C (200, 150) y D (0, 100), cuyas coordenadas están en metros. Para cada par consecutivo se multiplica la primera coordenada de un vértice por la segunda del siguiente y se resta el producto en sentido inverso. Las diferencias para A–B, B–C, C–D y D–A son 0, 30.000, 20.000 y 0. La mitad del valor absoluto de la suma es 25.000 m², equivalentes a 2,5 ha.
        .titulo-tercer-nivel.mt-4
          .titulo-tercer-nivel__icono
            img(src="@/assets/curso/temas/t1/icono-pill.svg")
          .titulo-tercer-nivel__texto
            h3 Estimación del volumen en un tramo de canal
        .bg-2.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t1/icono-6.svg" style="width: 84px")
            .col
              p.mb-0 Dos secciones consecutivas de un canal tienen áreas de corte de 1,20 m² y 1,60 m² y están separadas 25 m. El área media es (1,20 + 1,60) ÷ 2 = 1,40 m². El volumen estimado es 1,40 × 25 = 35 m³. La estimación supone que el cambio entre las secciones es gradual. Si el terreno cambia bruscamente, medir secciones intermedias permite representar mejor esa variación.
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-5.png" style="width: 292px").m-auto

    separador

    #t_1_5.titulo-segundo.color-acento-contenido
      h2 1.5 Unidades de medida y conversiones

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        .cajon.color-primario.p-4
          p.mb-0 En la libreta o archivo de campo, cada medición debe quedar asociada a su unidad. Antes de combinar valores en una fórmula, hay que convertirlos a unidades compatibles. Por ejemplo, para obtener un volumen en metros cúbicos al multiplicar un área por un espesor, el área debe estar en metros cuadrados y el espesor, en metros.
        p.mt-4.mb-0 La siguiente tabla reúne equivalencias y relaciones que se usan al pasar de las mediciones de campo a los cálculos topográficos. Cada fila incluye un ejemplo para comprobar cómo se convierte o se expresa la magnitud antes de utilizarla en el trabajo:
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t1/ilustracion-2.svg" style="width: 396px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 2.
          span Conversiones frecuentes en topografía agrícola
        .tabla-a.tabla--cf10.tabla--3col.color-acento-contenido
          table
            thead
              tr
                th Magnitud
                th Equivalencia o relación
                th Ejemplo de uso
            tbody
              tr
                td Longitud.
                td 1 m = 100 cm = 1.000 mm
                td Una diferencia de cota de 8 cm se registra como 0,08 m.
              tr
                td Superficie.
                td 1 ha = 10.000 m²
                td Un lote de 25.000 m² tiene un área de 2,5 ha.
              tr
                td Volumen.
                td 1 m³ = 1.000 L
                td Una capacidad de 3,5 m³ equivale a 3.500 L.
              tr
                td Ángulo.
                td 1° = 60′. Una vuelta completa equivale a 360° o 400 gon.
                td Para usar una calculadora en grados decimales, 12° 30′ equivale a 12,5°.
              tr
                td Pendiente.
                td Pendiente (%) = 100 × desnivel ÷ distancia horizontal.
                td Un ascenso de 0,30 m en 20 m horizontales corresponde a una pendiente del 1,5 %.

    p.mt-4(data-aos="fade-down") Como comprobación, si se proyecta un relleno uniforme de 8 cm sobre 400 m², primero se convierten los 8 cm a 0,08 m. Luego se multiplica 400 m² × 0,08 m y se obtienen 32 m³. En los cálculos con ángulos, también debe verificarse que la unidad de la lectura coincida con el modo de la calculadora.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5
          .row.g-0.align-items-stretch
            .col-auto
              img(src="@/assets/curso/temas/t1/panel-reflexionar.svg" style="width: 84px").h-100
            .col
              .p-4
                p
                  b Para reflexionar
                p.mb-0 Conviene preguntarse por qué el área de un lote medida siguiendo la superficie inclinada de una ladera es mayor que el área que aparece en el plano. La diferencia está en la proyección horizontal que usa la topografía.

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
