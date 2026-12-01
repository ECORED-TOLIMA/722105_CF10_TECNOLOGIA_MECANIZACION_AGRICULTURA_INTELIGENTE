<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Topografía y levantamientos topográficos

    p(data-aos="fade-down") La topografía permite conocer la forma, las dimensiones y el relieve de un terreno mediante mediciones que pueden representarse en un plano, un perfil o un modelo digital. En la mecanización agrícola, esa información sirve para calcular el área de un lote, planear la nivelación de un terreno arrocero, definir por dónde debe pasar una acequia o identificar sectores donde el agua podría acumularse.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bloque-texto-g.bloque-texto-g--oscuro.p-4
          .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/foto-1.png')})`}")
          .bloque-texto-g__texto.p-4
            p.mb-0 La utilidad de un levantamiento depende de que sus mediciones respondan a la decisión que se necesita tomar. Para estimar el área de siembra interesa conocer el contorno del lote y distinguirlo de las zonas que se excluirán del cultivo. Para diseñar un drenaje también se necesitan las cotas, los cambios de pendiente y la ubicación de las posibles salidas del agua. El propósito del trabajo orienta la selección del método, los equipos y los puntos que se medirán en campo.

    separador

    #t_2_1.titulo-segundo.color-acento-contenido
      h2 2.1 Topografía: concepto, características y finalidad

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p La topografía es la disciplina que reúne los procedimientos para medir y representar la posición de puntos y elementos del terreno. Para establecer dónde se encuentra un punto, se pueden medir distancias y direcciones. Para relacionarlo con el relieve, se determina su altura respecto a una referencia. Al combinar estas observaciones, es posible representar elementos como linderos, caminos y canales, así como las formas del terreno en las que se encuentran.
        .bg-1.p-4
          p.mb-0 En trabajos locales, como el levantamiento de un lote, las mediciones pueden representarse sobre un plano de trabajo cuando esa aproximación cumple la precisión requerida. Si los resultados deben integrarse con cartografía oficial o con levantamientos de otros predios, es necesario conocer el sistema de referencia en el que se expresan las coordenadas. La geodesia proporciona los marcos de referencia que permiten ubicar esos trabajos de manera coherente. Un levantamiento local puede apoyarse en ellos, aunque abarque un área pequeña.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t2/foto-2.png" style="width: 397px").m-auto

    p.mt-4(data-aos="fade-down") La finalidad de la topografía es producir información medible para planear, ejecutar o verificar una intervención en el terreno. Por ejemplo, antes de construir un canal, las mediciones permiten estudiar la trayectoria y el desnivel disponibles. Durante la construcción, sirven para trasladar al terreno el eje de la obra. Al finalizar, un levantamiento de control permite comparar las cotas construidas con las previstas en el diseño.

    separador

    #t_2_2.titulo-segundo.color-acento-contenido
      h2 2.2 Clasificación de la topografía

    p(data-aos="fade-down") Una forma de clasificar la topografía es observar qué información se necesita del terreno. En algunos trabajos basta con ubicar los elementos en planta. En otros interesa conocer su altura, o relacionar la ubicación horizontal con el relieve. De acuerdo con esa necesidad, se distinguen tres ramas:

    .tarjeta--container.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-1.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-planimetria.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Planimetría
        p.mb-0 Determina la posición horizontal de los puntos y permite representar la forma y las dimensiones de los elementos vistos desde arriba. Se emplea para dibujar linderos, caminos, construcciones y ejes de canales. Por ejemplo, al medir el contorno de un lote y la franja que ocupa un camino interno, se puede estimar el área disponible para la siembra.
      .col-md.tarjeta.bg-3.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-altimetria.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Altimetría
        p.mb-0 Determina las cotas de los puntos y los desniveles entre ellos respecto a una referencia vertical. La nivelación reúne los métodos utilizados para obtener esa información. Por ejemplo, al medir las cotas a lo largo de una acequia existente, es posible elaborar un perfil e identificar tramos donde cambia la pendiente del fondo.
      .col-md.tarjeta.bg-4.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-planialtimetria.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Planialtimetría
        p.mb-0 Integra la posición horizontal y la cota de los puntos. Esta combinación permite ubicar cada elemento en planta y relacionarlo con el relieve mediante representaciones como las curvas de nivel. Por ejemplo, en una ladera cafetera, un plano planialtimétrico permite observar cómo se distribuyen las pendientes dentro del lote y dónde se encuentran los caminos y drenajes existentes.

    p.mt-4(data-aos="fade-down") La siguiente figura compara las tres formas de representar un mismo lote. A la izquierda se percibe el contorno en planta. En el centro, el perfil A–B muestra cómo cambia la cota a lo largo de ese tramo. A la derecha, el contorno y las curvas de nivel se integran en una sola representación:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 3.
          span Representaciones planimétrica, altimétrica y planialtimétrica de un lote
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t2/figura-3-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t2/figura-3.svg" alt="Figura 3 que compara tres representaciones de un lote agrícola: la planimetría muestra su contorno, la altimetría muestra el ascenso de 2 m entre A y B, y la planialtimetría combina el contorno con las curvas de nivel.").w-100

    p.mt-4(data-aos="fade-down") La topografía también puede clasificarse según su finalidad. La topografía agrícola apoya la adecuación de tierras y el manejo del agua. La topografía de obras aporta información para diseñar y ejecutar proyectos de ingeniería. La topografía de control verifica las dimensiones, posiciones o cotas de una obra. La topografía catastral, por su parte, aporta información física de los predios en el marco de la gestión catastral.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/icono-1.svg" style="width: 84px")
            .col
              p.mb-0 Un mismo trabajo puede combinar las dos clasificaciones. Por ejemplo, el levantamiento para un canal de riego es agrícola por su finalidad y planialtimétrico por la información que recoge.

    separador

    #t_2_3.titulo-segundo.color-acento-contenido
      h2 2.3 Aplicaciones y equipos de la topografía

    .row.align-items-center(data-aos="fade-down")
      .col-lg-9
        p La aplicación agrícola orienta la elección de los equipos. Para medir el área de un lote interesa ubicar con claridad los vértices de su contorno. Para estudiar el recorrido de un canal interesa medir las cotas a lo largo del eje y, cuando corresponda, en secciones transversales. La extensión del terreno, la cobertura vegetal, la visibilidad entre puntos y la precisión requerida ayudan a decidir cómo realizar esas mediciones.
        p.mb-0 La siguiente tabla ejemplifica qué información se necesita en distintas labores agrícolas, qué producto puede obtenerse y qué equipos pueden apoyar el trabajo según las condiciones del terreno:
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t2/ilustracion-1.svg" style="width: 292px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 3.
          span Aplicaciones de la topografía y selección de equipos en agricultura
        .tabla-a.tabla--cf10.tabla--4col.color-acento-contenido
          table
            thead
              tr
                th Aplicación
                th Información que se necesita
                th Producto esperado
                th Equipos y condiciones de uso
            tbody
              tr
                td Medir la superficie de un lote.
                td Posición de los vértices y de los cambios de dirección del contorno.
                td Plano en planta y cálculo del área.
                td Un receptor GNSS puede utilizarse en sectores con buena visibilidad del cielo. La estación total es una opción cuando hay visual directa entre el instrumento y el prisma.
              tr
                td Preparar la nivelación de un lote arrocero.
                td Cotas distribuidas en el lote y puntos adicionales donde cambia el relieve.
                td Plano de cotas que sirva de base para el diseño de nivelación.
                td Nivel óptico o receptor GNSS con corrección RTK, según la precisión vertical exigida y las condiciones de observación. El nivel láser puede apoyar el control durante la adecuación.
              tr
                td Planear un canal de riego o drenaje.
                td Cotas del eje, cambios de pendiente y secciones transversales donde sean necesarias.
                td Perfil longitudinal y secciones del terreno.
                td Nivel óptico para determinar desniveles. Estación total cuando también se requiere registrar la posición horizontal de los puntos.
              tr
                td Trazar curvas a nivel en una ladera.
                td Puntos de igual cota a lo largo del recorrido previsto.
                td Trazado en campo para orientar una práctica de conservación del suelo.
                td Agronivel o nivel de manguera en trabajos locales cuya tolerancia sea compatible con estos instrumentos.
              tr
                td Representar el relieve para agricultura de precisión.
                td Puntos de elevación distribuidos en el terreno.
                td Modelo digital del terreno para analizar pendientes y zonas bajas.
                td GNSS o dron con fotogrametría. Si hay vegetación densa, se debe comprobar qué puntos representan el suelo y cuáles corresponden a la cobertura vegetal.

    p.mt-4(data-aos="fade-down") Los accesorios forman parte de la selección del equipo. Un nivel óptico requiere una mira graduada y un trípode estable. Una estación total puede requerir un prisma y un bastón, según el modo de medición. Verificar que estos accesorios sean compatibles y estén disponibles evita interrumpir el trabajo una vez iniciada la toma de datos.

    separador

    #t_2_4.titulo-segundo.color-acento-contenido
      h2 2.4 Normativa del IGAC aplicable a la topografía

    .bloque-texto-g.bloque-texto-g--oscuro.p-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/foto-3.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 En Colombia, el Instituto Geográfico Agustín Codazzi (IGAC) expide especificaciones técnicas en ámbitos como la cartografía básica oficial y el levantamiento predial. Para determinar qué documento corresponde, primero se identifica el propósito del trabajo. Un levantamiento para planear labores internas en una finca se organiza según las necesidades técnicas del proyecto. Si el producto se va a presentar en un trámite predial o se requiere como cartografía básica oficial, también se deben revisar las disposiciones aplicables y las condiciones de entrega de la entidad correspondiente.

    p.mt-4(data-aos="fade-down") La siguiente línea de tiempo recorre los principales cambios normativos y técnicos relacionados con los levantamientos topográficos en Colombia. Cada hito explica qué se estableció o modificó y en qué tipo de trabajo se consulta esa referencia:

    LineaTiempoE.linea-tiempo-e--cf10.mt-4
      .row(titulo="2018")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-1.svg" style="width: 129px")
            .col-lg-9
              p
                b Especificaciones para levantamientos planimétricos
              p.mb-0 La Resolución IGAC 643 de 2018 adopta especificaciones técnicas para los levantamientos planimétricos en actividades de barrido predial masivo y para los levantamientos topográficos planimétricos en casos puntuales.
      .row(titulo="2020")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-2.svg" style="width: 129px")
            .col-lg-9
              p
                b Especificaciones de la cartografía básica oficial
              p.mb-0 La Resolución IGAC 471 de 2020 establece los requisitos técnicos mínimos para productos como ortoimágenes, modelos digitales del terreno y bases de datos cartográficas vectoriales. Ese mismo año, la Resolución 529 modifica parte de esas disposiciones.
      .row(titulo="2021")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-3.svg" style="width: 129px")
            .col-lg-9
              p
                b Proyección cartográfica Origen Nacional
              p.mb-0 La Resolución IGAC 370 de 2021 establece la proyección cartográfica oficial Origen Nacional, referida al marco geodésico MAGNA-SIRGAS. Esta proyección permite expresar ubicaciones en coordenadas planas dentro del sistema oficial colombiano.
      .row(titulo="2022")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-4.svg" style="width: 129px")
            .col-lg-9
              p
                b Actualización de las especificaciones cartográficas
              p.mb-0 La Resolución IGAC 197 de 2022 modifica disposiciones de las resoluciones 471 y 529 de 2020 y actualiza requisitos técnicos aplicables a los productos de cartografía básica oficial.
      .row(titulo="2023")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-5.svg" style="width: 129px")
            .col-lg-9
              p
                b Regulación de la gestión catastral multipropósito
              p.mb-0 La Resolución IGAC 1040 de 2023 expide la Resolución Única de la Gestión Catastral Multipropósito. Es una referencia para los levantamientos que se realizan en el marco de la gestión catastral.
      .row(titulo="2024")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-6.svg" style="width: 129px")
            .col-lg-9
              p
                b Modificación parcial de la regulación catastral
              p.mb-0 La Resolución IGAC 746 de 2024 modifica parcialmente la Resolución 1040 de 2023. Ambas se consultan para identificar las disposiciones aplicables al trabajo catastral.
      .row(titulo="2025")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-7.svg" style="width: 129px")
            .col-lg-9
              p
                b Procedimiento para levantamientos prediales por método indirecto
              p.mb-0 La Agencia Nacional de Tierras publica la versión 5 del instructivo GINFO-I-013, que describe cómo realizar levantamientos planimétricos prediales por método indirecto en casos puntuales dentro de su ámbito de actuación.
      .row(titulo="2026")
        .col-12
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/hito-8.svg" style="width: 129px")
            .col-lg-9
              p
                b Nueva modificación de la regulación catastral
              p.mb-0 La Resolución IGAC 794 de 2026 introduce otra modificación parcial a la Resolución 1040 de 2023. Se consulta junto con esta y sus demás modificaciones cuando el levantamiento forma parte de la gestión catastral.

    p.mt-4(data-aos="fade-down") Por ejemplo, si una finca necesita medir un lote para calcular la superficie de siembra, el equipo de trabajo puede definir el perímetro, las exclusiones y el nivel de detalle según esa finalidad. Si después se necesita presentar un plano en un trámite predial, se revisan las condiciones de la entidad para establecer si las mediciones, la referencia de coordenadas y los productos existentes son aptos para ese uso.

    separador

    #t_2_5.titulo-segundo.color-acento-contenido
      h2 2.5 Levantamientos topográficos: concepto, tipos y alcance

    p(data-aos="fade-down") Un levantamiento topográfico es el conjunto de operaciones de campo y de oficina que permiten obtener, organizar y representar información de una porción del terreno. El trabajo empieza con el reconocimiento del área y la selección de referencias. Continúa con la toma de observaciones y termina con la revisión de los datos y la elaboración del producto solicitado, como un plano, un perfil o un modelo digital.

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t2/banner-2.png" style="width: 1228px").m-auto
      .col-12
        .bg-1.p-4
          p.mb-0 Según la información que se requiere, el levantamiento puede ser planimétrico, altimétrico o planialtimétrico. Según la forma de obtener los datos, se pueden realizar mediciones directas en campo, como las observaciones con estación total, nivel óptico o GNSS. También se pueden identificar o determinar elementos mediante métodos indirectos, a partir de insumos como fotografías aéreas u ortoimágenes. Por ejemplo, una ortoimagen puede ayudar a identificar el recorrido de un camino visible, mientras que una visita de campo permite comprobar los tramos ocultos por la vegetación o confirmar qué elementos corresponden al terreno observado.

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-auto
        figure
          img(src="@/assets/curso/temas/t2/icono-2.svg" style="width: 84px")
      .col
        p.mb-0 El alcance define qué área se cubrirá, qué elementos se medirán, qué precisión se requiere y cuáles serán los productos. Pensemos en dos solicitudes para el mismo lote. Si se necesita estimar su superficie, pueden bastar los puntos del contorno y los cambios de dirección del lindero. Si además se va a diseñar un drenaje, se requieren cotas en el interior, observaciones de las zonas bajas y mediciones en las posibles salidas del agua. Aunque el área de trabajo sea la misma, cambian la cantidad y la ubicación de los puntos que se deben medir.

    separador

    #t_2_6.titulo-segundo.color-acento-contenido
      h2 2.6 Metodologías, tecnología, altimetría, planimetría y aplicaciones en ladera

    p(data-aos="fade-down") La metodología de levantamiento determina desde dónde se observa cada punto, qué se mide y cómo se relacionan unas observaciones con otras. La selección depende de la forma del terreno, la visibilidad entre puntos y la información que debe quedar en el producto final. En planimetría, las siguientes metodologías permiten resolver distintas condiciones de campo:

    .tarjeta--container.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-1.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-poligonal.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Poligonal
        p.mb-0 Consiste en establecer una secuencia de estaciones conectadas mediante mediciones de ángulos y distancias. Resulta útil cuando se debe recorrer un perímetro o un trazado largo y desde una sola estación no se observa todo el terreno. Por ejemplo, se pueden instalar estaciones sucesivas para avanzar alrededor de un lote cuyo lindero tiene varios quiebres.
      .col-md.tarjeta.bg-3.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-radiacion.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Radiación
        p.mb-0 Permite medir varios puntos visibles desde una estación de posición conocida. Es útil para levantar detalles dentro de un sector, como las esquinas de una construcción, el borde de un camino y el eje de una acequia que se pueden observar desde el mismo lugar.
      .col-md.tarjeta.bg-4.p-5
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-interseccion.svg" style="width: 150px")
        p.text-center(style="font-size: 1.125em")
          b Intersección
        p.mb-0 Permite determinar la posición de un punto a partir de observaciones hechas desde estaciones conocidas. Puede aplicarse cuando el punto es visible, pero resulta difícil acceder a él. Por ejemplo, se puede ubicar un detalle en la orilla opuesta de un canal mediante observaciones angulares tomadas desde dos posiciones de la orilla accesible.

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-9
        p En altimetría, la nivelación geométrica obtiene desniveles mediante lecturas sobre una mira, mientras que la nivelación trigonométrica los calcula a partir de distancias y ángulos verticales. Los sistemas GNSS también permiten obtener alturas cuando las condiciones de observación y la precisión requerida lo permiten. Con este último método, se debe verificar qué tipo de altura entrega el receptor y cómo se relaciona con la referencia vertical que utilizará el proyecto.
        .bg-2.r-10.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/icono-3.svg" style="width: 84px")
            .col
              p.mb-0 Para representar un terreno relativamente uniforme, se pueden distribuir las mediciones en una cuadrícula. En una ladera conviene complementar esa distribución con puntos ubicados donde el relieve cambia, como bordes de terrazas, quiebres de pendiente y fondos de vaguada. La siguiente figura presenta un perfil esquemático en el que se observa por qué es importante medir esos puntos antes de representar el terreno.
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t2/ilustracion-2.svg" style="width: 292px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 4.
          span Puntos de medición en el perfil de una ladera
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t2/figura-4-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t2/figura-4.svg" alt="Figura 4 que muestra el perfil de una ladera con puntos medidos en la parte alta, un cambio de pendiente, el borde de una terraza y el fondo de una vaguada.").w-100

    p.mt-4(data-aos="fade-down") La tecnología facilita la captura de datos, pero la elección del método sigue dependiendo de las condiciones del terreno. En un lote abierto, el GNSS con RTK puede facilitar la medición de puntos distribuidos en una cuadrícula. En una ladera con cobertura arbórea que dificulta la recepción satelital, puede emplearse una estación total si es posible mantener la visual entre el instrumento y el prisma. Si el propósito es trazar una curva a nivel para una práctica local de conservación del suelo, también se puede considerar un agronivel, siempre que su precisión sea suficiente para el trabajo.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/icono-4.svg" style="width: 84px")
            .col
              p
                b Ejemplo sobre elección del método de levantamiento
              p.mb-0 Una finca necesita: (a) el área de un lote plano de 40 ha para un crédito; (b) un plano de cotas para nivelar 15 ha de arroz; y (c) curvas a nivel para sembrar café en 3 ha de ladera con sombrío. Elección: (a) GNSS con precisión submétrica o RTK recorriendo los linderos; (b) GNSS RTK o nivel láser con cuadrícula de 20 × 20 m; (c) agronivel o nivel de manguera, porque el sombrío bloquea la señal satelital y la obra no requiere precisión centimétrica.

    separador

    #t_2_7.titulo-segundo.color-acento-contenido
      h2 2.7 Planeación del levantamiento y organización de la cuadrilla

    .row.align-items-start(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t2/foto-4.png" style="width: 396px").m-auto
      .col-lg-8
        .bg-1.p-4
          p.mb-0 La planeación comienza por acordar qué información se necesita y para qué se utilizará. Antes de salir a campo, conviene revisar los planos existentes, identificar puntos de referencia y reconocer las condiciones de acceso y visibilidad. Con esos datos se eligen el método, los equipos, la distribución de puntos, el personal y el tiempo requerido. Por ejemplo, si se va a levantar el perfil de un canal, se deben prever mediciones en el eje y en los lugares donde cambia la pendiente o se plantean entradas y salidas de agua.
        p.mt-4.mb-0 La siguiente tabla relaciona las decisiones de planeación con lo que la cuadrilla debe comprobar en cada momento del trabajo:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 4.
          span Planeación y organización de un levantamiento en campo
        .tabla-a.tabla--cf10.tabla--3col.color-acento-contenido
          table
            thead
              tr
                th Momento
                th Decisión de planeación
                th Comprobación de la cuadrilla
            tbody
              tr
                td Definir el trabajo.
                td Precisar el propósito, el área, los elementos por medir, la tolerancia aplicable y el producto esperado.
                td Verificar que todos conozcan el objetivo y los límites del área que se cubrirá.
              tr
                td Reconocer el terreno.
                td Identificar accesos, obstáculos, puntos de referencia y lugares donde se instalarán los equipos.
                td Confirmar que las estaciones previstas permitan observar los puntos y que se pueda recorrer el terreno.
              tr
                td Preparar la jornada.
                td Asignar funciones, seleccionar equipos y accesorios, revisar baterías y organizar el transporte.
                td Comprobar el estado del equipo, la disponibilidad de accesorios y los medios para registrar las observaciones.
              tr
                td Ejecutar el levantamiento.
                td Seguir el orden de medición y ajustar el recorrido si las condiciones de campo lo requieren.
                td Identificar cada punto y revisar que las observaciones correspondan al croquis o al recorrido previsto.
              tr
                td Cerrar la jornada.
                td Revisar la cobertura y aplicar los controles definidos según el método empleado.
                td Confirmar que se midieron los sectores previstos, verificar los puntos de control o los cierres que correspondan y respaldar los registros.

    p.mt-4(data-aos="fade-down") La distribución de funciones depende del equipo y del método. En un levantamiento con estación total convencional, una persona opera el instrumento y otra ubica el prisma en los puntos indicados. Según el tamaño de la cuadrilla, un auxiliar puede llevar el croquis, identificar los puntos o apoyar su materialización. Si se utiliza GNSS con RTK, el operador puede recorrer el lote con un receptor móvil y registrar los puntos. Cuando el terreno lo exige, un auxiliar puede apoyar el recorrido, verificar nombres de puntos y confirmar que se cubran los sectores previstos.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-2.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t2/icono-5.svg" style="width: 84px")
            .col
              p.mb-0 Por ejemplo, antes de medir un drenaje en una finca, la cuadrilla acuerda desde qué punto se inicia el recorrido, quién operará el instrumento y cómo se identificarán las secciones. Al finalizar la jornada, compara lo medido con el recorrido planeado y comprueba si quedaron registradas las entradas, los cambios de pendiente y la salida. Esta revisión permite detectar datos faltantes mientras todavía es posible completar el levantamiento en campo.

</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
