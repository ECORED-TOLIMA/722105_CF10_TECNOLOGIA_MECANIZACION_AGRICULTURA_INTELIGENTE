<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Equipos topográficos, GNSS y láser

    .row.align-items-start(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t4/foto-1.png" style="width: 396px").m-auto
      .col-lg-8
        p La selección de un equipo topográfico comienza por definir qué se necesita medir y con qué precisión. Para determinar el desnivel a lo largo de una acequia puede ser suficiente un nivel óptico. Para registrar la posición y la altura de numerosos puntos en un lote abierto, puede resultar más práctico un receptor GNSS. En ambos casos, las condiciones del terreno influyen en la elección del instrumento y en la forma de utilizarlo.
        .cajon.color-secundario.p-4
          p.mb-0 La calidad de las mediciones depende también de cómo se instala, configura y verifica el equipo. Una estación total mal centrada puede afectar las observaciones de toda una estación. Del mismo modo, una altura de antena mal registrada puede trasladar un error a las cotas de un levantamiento GNSS. La revisión previa y las comprobaciones de campo permiten detectar estas diferencias antes de utilizar los datos para diseñar o ejecutar una obra.

    separador

    #t_4_1.titulo-segundo.color-acento-contenido
      h2 4.1 Equipos: concepto, tipos, finalidad y clasificación

    .row.align-items-start(data-aos="fade-down")
      .col-lg-9
        .bg-6.r-10.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t4/icono-1.svg" style="width: 84px")
            .col
              p.mb-0 Un equipo topográfico es un instrumento o conjunto de dispositivos que permite obtener información medible del terreno. Según su diseño, puede medir longitudes, ángulos, diferencias de altura o posiciones. Algunos equipos, como la estación total, combinan varias mediciones y calculan coordenadas a partir de una estación previamente definida y orientada.
        p.mt-4.mb-0 La siguiente tabla clasifica los equipos según su principio de funcionamiento y relaciona la información que proporcionan con una aplicación agrícola:
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t4/foto-2.png" style="width: 292px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 8.
          span Clasificación y aplicaciones de los equipos topográficos
        .tabla-a.tabla--cf10.tabla--4col.color-acento-contenido
          table
            thead
              tr
                th Grupo
                th Equipos representativos
                th Información que proporcionan
                th Aplicación agrícola
            tbody
              tr
                td Instrumentos básicos o manuales.
                td Cinta métrica, brújula y clinómetro.
                td Longitudes, orientaciones aproximadas e inclinaciones, según el instrumento.
                td Elaborar un croquis inicial o reconocer sectores con cambios de pendiente.
              tr
                td Instrumentos ópticos.
                td Nivel óptico y teodolito óptico.
                td Lecturas de mira para determinar desniveles y lecturas angulares, respectivamente.
                td Medir cotas a lo largo de una acequia u observar el cambio de dirección entre dos tramos de un lindero.
              tr
                td Instrumentos electrónicos.
                td Estación total y nivel digital.
                td Ángulos y distancias en la estación total. Lecturas electrónicas de mira en el nivel digital.
                td Ubicar puntos de una obra de drenaje o levantar un perfil altimétrico.
              tr
                td Equipos satelitales.
                td Receptor GNSS y controladora.
                td Posiciones y alturas referidas al sistema configurado.
                td Medir el perímetro de un lote o captar puntos distribuidos en una superficie abierta.
              tr
                td Equipos láser.
                td Emisor rotatorio y receptor.
                td Un plano de referencia para comparar alturas.
                td Comprobar niveles o guiar la nivelación mecanizada de un lote.
              tr
                td Sistemas de captura aérea.
                td Dron con cámara o sensor LiDAR.
                td Imágenes superpuestas o mediciones de distancia que se procesan para obtener productos cartográficos.
                td Documentar el estado de un lote o generar un modelo del terreno para estudiar su relieve.

    p.mt-4(data-aos="fade-down") La elección se ajusta a la magnitud que se necesita medir y a las condiciones de observación. Por ejemplo, para levantar el perfil de un canal bajo árboles se puede emplear un nivel óptico si existe visibilidad entre el instrumento y la mira. Para medir una cuadrícula de puntos en un lote abierto, el GNSS puede facilitar el trabajo si la precisión vertical obtenida cumple la tolerancia del proyecto.

    separador

    #t_4_2.titulo-segundo.color-acento-contenido
      h2
        | 4.2 Componentes, accesorios,&nbsp;
        em firmware
        |  y ficha técnica

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        .cajon.color-primario.p-4
          p.mb-0 Antes de llevar un equipo topográfico al campo, es necesario comprobar que esté completo, que sus accesorios sean compatibles y que sus prestaciones respondan a las exigencias del levantamiento. Esta revisión ayuda a anticipar qué elementos se necesitan para instalar el instrumento, configurarlo y registrar las mediciones en las condiciones previstas.
        p.mt-4.mb-0 Para realizar esta revisión, conviene distinguir cuatro conceptos relacionados con la preparación y el uso del equipo topográfico:
      .col-lg-4.mt-4.mt-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t4/foto-3.png" style="width: 396px").m-auto

    .row.justify-content-center.mt-4
      .col-lg-10
        AcordionA.acordion--cf10(tipo="b")
          .row(titulo="Los componentes")
            .col-12
              p.mb-0 Forman parte del instrumento y determinan cómo realiza sus mediciones. Una estación total integra un anteojo para dirigir la visual, sensores para medir ángulos, un distanciómetro electrónico y un procesador para registrar y calcular resultados. Un equipo GNSS cuenta con una antena y un receptor para captar y procesar las señales satelitales. La controladora permite configurar el trabajo, identificar los puntos y revisar la información registrada.
          .row(titulo="Los accesorios")
            .col-12
              p.mb-0 Complementan el instrumento y se eligen según el método de observación. Para trabajar con estación total se puede necesitar un trípode, una base nivelante, un prisma y un bastón. En la nivelación óptica se utiliza una mira graduada. En un levantamiento GNSS, el bastón y su nivel de burbuja ayudan a mantener la antena sobre el punto que se está midiendo. Revisar los accesorios junto con el instrumento permite confirmar que el conjunto está preparado para el trabajo previsto.
          .row(titulo="El <em>firmware</em>")
            .col-12
              p.mb-0 Es el programa interno que controla funciones del equipo, como la lectura de sensores, el almacenamiento de observaciones o la comunicación con otros dispositivos. Antes de actualizarlo, se consulta la documentación del fabricante y se comprueba la compatibilidad con la controladora, los accesorios y el <em>software</em> de campo.
          .row(titulo="La ficha técnica")
            .col-12
              p.mb-0 Resume las prestaciones del equipo. El manual técnico explica cómo instalarlo, operarlo y mantenerlo. Para seleccionar un instrumento, conviene revisar en la ficha la precisión declarada, las condiciones en que se obtiene, el alcance, la autonomía y la protección frente al polvo y al agua. Por ejemplo, si el trabajo exige comparar cotas en un lote arrocero, se necesita revisar el desempeño vertical del receptor GNSS y las condiciones necesarias para obtenerlo.

    separador

    #t_4_3.titulo-segundo.color-acento-contenido
      h2 4.3 Montaje, nivelación, calibración, tolerancias y cuidado de los equipos

    p(data-aos="fade-down") Antes de iniciar un levantamiento con estación total, el instrumento debe quedar firme, centrado sobre el punto de estación y nivelado. Centrar consiste en hacer coincidir el eje vertical del instrumento con la marca del terreno. Nivelar consiste en ajustar el instrumento para que ese eje quede vertical. Como un ajuste puede afectar al otro, ambas condiciones se comprueban antes de comenzar las mediciones.
    p(data-aos="fade-down") A continuación, se relaciona cómo se disponen los elementos del montaje. Para interpretarlos, conviene reconocer qué función cumple cada uno:

    .row.justify-content-center.mt-4
      .col-lg-10
        ImagenInfografica.img-infografica--cf10.color-acento-contenido.d-none.d-md-block
          template(v-slot:imagen)
            figure
              img(src="@/assets/curso/temas/t4/infografica.svg" alt="").w-100
          .tarjeta.color-secundario.p-3(x="58.1%" y="13.3%" numero="+")
            .h5.mb-2 Estación total
            p.mb-0 Es el instrumento que mide los ángulos y las distancias del levantamiento.
          .tarjeta.color-secundario.p-3(x="58.1%" y="31.1%" numero="+")
            .h5.mb-2 Base nivelante
            p.mb-0 Une el instrumento al soporte y permite ajustar su nivelación mediante los tornillos nivelantes.
          .tarjeta.color-secundario.p-3(x="58.1%" y="48.9%" numero="+")
            .h5.mb-2 Trípode
            p.mb-0 Sostiene el equipo y proporciona una base estable durante la medición.
          .tarjeta.color-secundario.p-3(x="58.1%" y="66.7%" numero="+")
            .h5.mb-2 Eje de centrado
            p.mb-0 Es la línea que indica la alineación entre el centro del instrumento y la marca del terreno. En la imagen se representa con un trazo discontinuo.
          .tarjeta.color-secundario.p-3(x="58.1%" y="84.5%" numero="+")
            .h5.mb-2 Punto de estación
            p.mb-0 Es la marca física del terreno sobre la que se instala y se centra el instrumento.
        figure.d-md-none
          img(src="@/assets/curso/temas/t4/infografica-m.svg" alt="Los elementos del montaje de una estación total: el instrumento, la base nivelante, el trípode, el eje de centrado y el punto de estación.").w-100

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t4/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Paso a paso para montar, centrar y nivelar una estación total

    p(data-aos="fade-down") La siguiente secuencia se aplica cuando el instrumento se instala sobre un punto de coordenadas conocidas y el levantamiento requiere orientar las mediciones. Los ajustes específicos se realizan según el manual del modelo utilizado:

    .row.align-items-start.mt-4
      .col-lg-8
        LineaTiempoD.linea-tiempo-d--cf10.color-acento-botones
          .row(numero="1" titulo="Identificación del punto de estación")
            .col-12
              p.mb-0 Localizar el mojón, clavo o estaca y comprobar que su identificación coincida con la registrada en el plano o en la ficha de campo. Determinar cuál es la marca exacta sobre la que se debe centrar el instrumento.
          .row(numero="2" titulo="Instalación del trípode")
            .col-12
              p.mb-0 Abrir las patas, situar el cabezal aproximadamente sobre la marca y dejarlo lo más horizontal posible. Afirmar las patas en una superficie estable y comprobar que los seguros estén ajustados.
          .row(numero="3" titulo="Fijación y centrado del instrumento")
            .col-12
              p.mb-0 Sujetar la estación total al trípode con el tornillo central. Utilizar la plomada óptica o láser del equipo para comprobar que el eje del instrumento coincida con la marca del terreno.
          .row(numero="4" titulo="Nivelación y reconfirmación del centrado")
            .col-12
              p.mb-0 Realizar la nivelación inicial y completar el ajuste fino con los tornillos nivelantes y el indicador del equipo. Revisar nuevamente la plomada. Si el eje del instrumento deja de coincidir con la marca, corregir el centrado y repetir ambas comprobaciones.
          .row(numero="5" titulo="Registro de los datos y orientación de la estación")
            .col-12
              p.mb-0 Ingresar las coordenadas del punto ocupado y medir la altura del instrumento conforme al procedimiento del fabricante. Orientar la estación mediante una visual hacia un punto conocido. Si se utiliza un prisma, registrar la altura y la configuración correspondientes.
          .row(numero="6" titulo="Comprobación del montaje antes de medir los detalles")
            .col-12
              p.mb-0 Medir un punto de control adicional y comparar el resultado con sus datos conocidos. Si la diferencia supera la tolerancia del proyecto, revisar el centrado, la nivelación, la orientación y los datos ingresados antes de continuar.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t4/foto-4.png" style="width: 396px").m-auto

    p.mt-4(data-aos="fade-down")
      | La&nbsp;
      b verificación
      |  comprueba si el equipo se comporta dentro de los límites esperados. La calibración compara sus indicaciones con referencias de valor conocido para determinar sus desviaciones. Si el equipo requiere un ajuste, se realiza según el procedimiento del fabricante o mediante el servicio técnico correspondiente. La tolerancia del proyecto permite decidir si las diferencias observadas son admisibles para el trabajo.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-7.p-4
          p.mb-0 Al finalizar la jornada, se debe revisar el equipo, limpiarlo según las instrucciones del fabricante y transportarlo en su estuche. Si el instrumento recibió un golpe, el trípode se desplazó o la nivelación cambió, se repiten las comprobaciones antes de continuar el levantamiento.

    separador

    #t_4_4.titulo-segundo.color-acento-contenido
      h2 4.4 GNSS en topografía: constelaciones, segmentos y vulnerabilidad

    p(data-aos="fade-down") Los sistemas globales de navegación por satélite (GNSS) permiten determinar la posición de un receptor mediante señales emitidas desde el espacio. Entre las constelaciones globales se encuentran GPS, de Estados Unidos, GLONASS, de Rusia, Galileo, de la Unión Europea, y BeiDou, de China. Un receptor multiconstelación puede combinar señales de varios sistemas, según sus capacidades y su configuración.
    p(data-aos="fade-down") Para entender cómo se obtiene una posición, se pueden distinguir tres segmentos. Cada uno cumple una función diferente en el sistema:

    .row.mt-4(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        .tarjeta--boton.tarjeta--boton-cf10.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.icono-doble
                img(src="@/assets/curso/temas/t4/icono-espacial.svg" style="width: 116px")
                img.icono-doble__over(src="@/assets/curso/temas/t4/icono-espacial-over.svg" style="width: 116px")
          p.text-center(style="font-size: 1.125em")
            b Segmento espacial
          p.text-center.mb-0 Comprende los satélites que transmiten las señales utilizadas para el posicionamiento.
      .col-lg-4.mb-4.mb-lg-0
        .tarjeta--boton.tarjeta--boton-cf10.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.icono-doble
                img(src="@/assets/curso/temas/t4/icono-control.svg" style="width: 116px")
                img.icono-doble__over(src="@/assets/curso/temas/t4/icono-control-over.svg" style="width: 116px")
          p.text-center(style="font-size: 1.125em")
            b Segmento de control
          p.text-center.mb-0 Comprende las estaciones terrestres que supervisan el funcionamiento de los satélites y actualizan la información de navegación.
      .col-lg-4
        .tarjeta--boton.tarjeta--boton-cf10.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.icono-doble
                img(src="@/assets/curso/temas/t4/icono-usuario.svg" style="width: 116px")
                img.icono-doble__over(src="@/assets/curso/temas/t4/icono-usuario-over.svg" style="width: 116px")
          p.text-center(style="font-size: 1.125em")
            b Segmento de usuario
          p.text-center.mb-0 Comprende los receptores que captan las señales y las procesan para calcular su posición.

    p.mt-4(data-aos="fade-down") En campo, la calidad de la medición puede verse afectada por la obstrucción de las señales, la distribución de los satélites en el cielo, las condiciones atmosféricas y las interferencias. También puede presentarse multitrayecto, que ocurre cuando parte de la señal rebota en una superficie, como un techo metálico, y llega al receptor por un recorrido distinto al directo. La cercanía a árboles o construcciones debe tenerse en cuenta al seleccionar los lugares de observación.

    .row.g-0.mt-4(data-aos="fade-down")
      .col-12
        figure
          img(src="@/assets/curso/temas/t4/banner.png" style="width: 1228px").m-auto
      .col-12
        .bg-1.p-4
          p.mb-0 Por ejemplo, si se mide el lindero de un lote junto a una construcción, es posible que los indicadores de calidad cambien al acercarse a ella. El operador debe revisar los valores reportados y comprobar si cumplen el criterio del levantamiento. Si las condiciones impiden obtener una observación adecuada, se puede medir el punto desde una estación total vinculada a los mismos puntos de control.

    separador

    #t_4_5.titulo-segundo.color-acento-contenido
      h2 4.5 Técnicas de corrección: RTK, RTX y NTRIP

    .row.align-items-start(data-aos="fade-down")
      .col-lg-9
        p
          | El&nbsp;
          b RTK
          | , o posicionamiento cinemático en tiempo real, utiliza datos de una estación base o de una red de referencia para que un receptor móvil calcule su posición en campo. En una finca se puede instalar una base propia sobre un punto conocido o utilizar el servicio de una red de estaciones de operación continua. En ambos casos, es necesario revisar el sistema de referencia, la altura de la antena y la calidad de la solución antes de aceptar las coordenadas.
        .cajon.color-primario.p-4
          p.mb-0
            b NTRIP
            |  es un protocolo utilizado para transmitir datos GNSS, incluidas correcciones, a través de internet. Un receptor que trabaja en RTK puede recibir las correcciones mediante NTRIP.&nbsp;
            b RTX
            | , por su parte, es el nombre comercial de un servicio de posicionamiento preciso en un punto. Utiliza correcciones suministradas por satélite o internet, según el servicio y el equipo, y requiere que la solución alcance la calidad prevista antes de registrar los puntos.
      .col-lg-3.mt-4.mt-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t4/foto-5.png" style="width: 292px").m-auto

    p.mt-4(data-aos="fade-down") La siguiente tabla permite comparar qué necesita cada modalidad para funcionar y qué comprobación conviene hacer antes de iniciar las mediciones:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 9.
          span Modalidades de trabajo y recepción de correcciones GNSS
        .tabla-a.tabla--cf10.tabla--3col-b.color-acento-contenido
          table
            thead
              tr
                th Modalidad
                th Cómo recibe los datos o las correcciones
                th Qué se comprueba en campo
            tbody
              tr
                td RTK con base propia y enlace por radio.
                td La base transmite al receptor móvil mediante un enlace de radio.
                td Coordenadas y altura de la base, configuración del enlace y recepción estable en el área de trabajo.
              tr
                td RTK con correcciones por NTRIP.
                td El receptor recibe por internet datos de una estación o una red de referencia.
                td Disponibilidad de conexión, acceso al servicio, referencia de las correcciones y calidad de la solución.
              tr
                td Servicio RTX.
                td El equipo compatible recibe correcciones por satélite o por internet, según el servicio contratado.
                td Compatibilidad, cobertura, estado de la suscripción y convergencia de la solución.
              tr
                td Posprocesamiento.
                td Se almacenan las observaciones en campo y se procesan después con los datos de referencia.
                td Disponibilidad de los archivos, coincidencia de los periodos de observación y registro de las alturas de antena.

    p.mt-4(data-aos="fade-down") Para medir la cuadrícula de un lote arrocero, por ejemplo, se puede utilizar RTK con una base propia si el enlace de radio cubre el área, o correcciones por NTRIP si se dispone de una conexión estable y acceso a una red. Antes de continuar con la cuadrícula, una lectura sobre un punto de control permite comprobar que el sistema y la referencia vertical se configuraron como se esperaba.

    separador

    #t_4_6.titulo-segundo.color-acento-contenido
      h2 4.6 Equipo láser: concepto, funcionamiento, componentes y operación

    p(data-aos="fade-down") Un nivel láser rotatorio genera un plano de referencia mediante el giro del haz emitido. El plano puede ser horizontal o, si el modelo lo permite, inclinado según la pendiente configurada. Un receptor detecta la posición del haz y permite identificar si la lectura está por encima, por debajo o en el nivel de referencia.

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t4/foto-6.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 El sistema básico comprende un emisor sobre un trípode o soporte firme y un receptor que puede montarse en una mira. Cuando se integra con una niveladora agrícola, un receptor instalado en la máquina detecta su posición respecto al plano láser. La caja de control utiliza esa información para guiar el ajuste de la cuchilla. En equipos con control automático, el sistema actúa sobre el mecanismo hidráulico según la configuración de trabajo.

    p.mt-4(data-aos="fade-down") Para utilizar el plano láser como referencia topográfica, primero se relaciona con una cota conocida. Por ejemplo, en un lote arrocero se puede tomar como base un punto de control para verificar la lectura del receptor antes de recorrer la parcela. Si el emisor o el trípode se mueven, se debe restablecer la referencia y comprobarla de nuevo, porque el desplazamiento puede afectar todas las lecturas posteriores.

    separador

    #t_4_7.titulo-segundo.color-acento-contenido
      h2 4.7 Drones y fotogrametría en la topografía agrícola

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p Un dron equipado con una cámara puede capturar fotografías aéreas superpuestas. La fotogrametría relaciona puntos visibles en varias imágenes para reconstruir la forma y la posición de elementos del terreno. La calidad del resultado depende, entre otros factores, de la planificación del vuelo, la visibilidad del suelo, la calidad de las fotografías y la forma en que se vinculan las imágenes con las referencias del levantamiento.
        p Según el objetivo del trabajo, el procesamiento puede generar distintos productos. Los siguientes se utilizan para interpretar el lote y su relieve:
        LineaTiempoD.linea-tiempo-d--cf10.color-acento-botones
          .row(numero="1" titulo="Ortoimagen")
            .col-12
              p.mb-0 Es una imagen aérea corregida geométricamente para reducir las distorsiones producidas por la inclinación de la cámara y las variaciones del relieve. Permite observar y ubicar elementos visibles del terreno, como caminos, canales, cercas y zonas cultivadas. Si su resolución y exactitud son adecuadas para el trabajo, también puede utilizarse para medir distancias o estimar superficies en planta.
          .row(numero="2" titulo="Nube de puntos")
            .col-12
              p.mb-0 Es un conjunto de puntos tridimensionales que representa las superficies captadas durante el levantamiento. Cada punto tiene coordenadas que indican su posición horizontal y su altura. Según lo que se haya captado, la nube puede incluir puntos del suelo, de la vegetación y de las construcciones. Su procesamiento permite generar modelos digitales de superficie y del terreno.
          .row(numero="3" titulo="Modelo digital de superficie")
            .col-12
              p.mb-0 Representa la elevación de las superficies visibles captadas durante el levantamiento, como la parte superior de los cultivos, las copas de los árboles y los techos de las construcciones. En los sectores despejados representa la elevación del suelo. En agricultura, puede utilizarse para analizar la altura de la vegetación al compararlo con un modelo digital del terreno.
          .row(numero="4" titulo="Modelo digital del terreno")
            .col-12
              p.mb-0 Representa el relieve del suelo. Para elaborarlo, se identifican los puntos que corresponden al terreno y se separan los asociados con la vegetación, las construcciones y otros objetos. A partir de este modelo se pueden generar perfiles, mapas de pendientes y curvas de nivel para apoyar la planeación del drenaje o la nivelación de lotes, siempre que los datos tengan la calidad requerida.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t4/foto-7.png" style="width: 396px").m-auto

    p.mt-4(data-aos="fade-down") Ejemplificando un poco lo anterior, la siguiente figura compara dos formas de representar la elevación de un mismo lote agrícola. El modelo digital de superficie sigue la altura de los elementos visibles, como el árbol, el cultivo y la construcción. El modelo digital del terreno representa el relieve del suelo, que sirve de base para analizar pendientes y planear el drenaje:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 7.
          span Comparación de los modelos digitales de superficie y del terreno
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t4/figura-7-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t4/figura-7.svg" alt="Figura 7 que compara dos perfiles del mismo lote agrícola. El modelo digital de superficie incluye el árbol, el cultivo y la construcción. El modelo digital del terreno muestra el relieve del suelo bajo esos elementos.").w-100

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-3.mb-4.mb-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t4/foto-8.png" style="width: 292px").m-auto
      .col-lg-9
        p En un cultivo denso, las fotografías pueden reconstruir la parte superior de la vegetación y dejar zonas del suelo sin observación directa. Un sensor LiDAR puede aportar retornos del suelo donde la cobertura lo permite. Para generar un modelo del terreno, esos retornos se deben identificar y separar de los correspondientes a vegetación y otros elementos.
        .bg-6.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t4/icono-2.svg" style="width: 80px")
            .col
              p.mb-0 El uso de un dron con posicionamiento RTK facilita la georreferenciación de las imágenes. La exactitud del producto se comprueba con puntos de verificación independientes, cuyas coordenadas se miden en tierra y se comparan con las del modelo. Para planificar la operación en Colombia, se consulta el RAC 100 vigente y se revisan las condiciones aplicables a la zona y al tipo de vuelo.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-5
          .row.g-0.align-items-stretch
            .col-auto
              img(src="@/assets/curso/temas/t4/panel-reflexionar.svg" style="width: 84px").h-100
            .col
              .p-4
                p
                  b Para reflexionar
                p.mb-0 Conviene preguntarse por qué un emisor láser debe instalarse sobre una base firme y lejos del tránsito de la maquinaria. Un leve movimiento del emisor desplaza el plano de referencia en todo el lote.

</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
