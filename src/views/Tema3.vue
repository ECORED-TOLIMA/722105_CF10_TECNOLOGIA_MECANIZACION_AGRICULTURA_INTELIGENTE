<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Coordenadas y sistemas de referencia

    p(data-aos="fade-down") Dos cuadrillas pueden medir el mismo punto de una finca y obtener valores diferentes si trabajan con sistemas de coordenadas distintos. Para comparar sus resultados, es necesario conocer qué representa cada valor, en qué unidad se expresó y cuál fue la referencia utilizada. Esta información permite volver a localizar un lindero, recuperar el eje de un canal o retomar un levantamiento en otra jornada.

    .bloque-texto-g.bloque-texto-g--oscuro.p-4.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La referencia vertical también influye en la interpretación de las mediciones. En un proyecto de drenaje, por ejemplo, las cotas de las entradas, el fondo y la salida del canal deben referirse a una misma base para calcular el desnivel entre ellas. Identificar las referencias horizontal y vertical desde la planeación facilita combinar observaciones de distintos equipos y conservar datos que puedan utilizarse en trabajos posteriores.

    separador

    #t_3_1.titulo-segundo.color-acento-contenido
      h2 3.1 Coordenadas: concepto, tipos y sistemas

    .row.align-items-start(data-aos="fade-down")
      .col-lg-9
        p Las coordenadas son los valores que indican la posición de un punto dentro de un sistema definido. Para interpretarlas, se necesita conocer el orden de los valores, las unidades y la referencia a la que pertenecen. Una pareja de números como 1.025,30 y 1.018,70 puede ubicar una estaca dentro de un lote si se sabe qué valor corresponde a cada eje, dónde se estableció el origen y cómo se orientó el sistema.
        .bg-2.r-10.p-4
          p.mb-0 Las coordenadas geográficas expresan la ubicación mediante latitud y longitud. La latitud señala la posición al norte o al sur del ecuador, mientras que la longitud indica la posición al este o al oeste del meridiano de Greenwich. Las coordenadas planas proyectadas suelen expresarse en metros mediante valores de este y norte. Un sistema local también puede usar ejes planos en metros, definidos para las necesidades particulares de un proyecto.
        p.mt-4.mb-0 La siguiente tabla ejemplifica cómo se puede registrar la posición de un punto y qué información se necesita para interpretar cada registro:
      .col-lg-3.mt-4.mt-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t3/foto-2.png" style="width: 292px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 5.
          span Formas de expresar la posición de un punto topográfico
        .tabla-a.tabla--cf10.tabla--4col-b.color-acento-contenido
          table
            thead
              tr
                th Forma de registro
                th Qué expresa
                th Ejemplo de uso
                th Información que debe acompañarla
            tbody
              tr
                td Coordenadas geográficas.
                td Latitud y longitud, en grados.
                td Ubicar el acceso a una finca a partir de una lectura GNSS.
                td Sistema de referencia, formato angular y orden de los valores.
              tr
                td Coordenadas planas proyectadas.
                td Posición este y norte, generalmente en metros.
                td Integrar el contorno de un lote con otras capas de información geográfica.
                td Sistema de referencia, proyección, unidades y orden de los ejes.
              tr
                td Coordenadas planas locales.
                td Posición respecto a un origen y a unos ejes definidos para el proyecto.
                td Ubicar un canal interno respecto a un mojón de la finca.
                td Ubicación del origen, orientación de los ejes, unidades y puntos de referencia.
              tr
                td Cota o altura.
                td Posición vertical del punto, generalmente en metros.
                td Determinar el desnivel entre la entrada y la salida de una acequia.
                td Tipo de altura y referencia vertical utilizada.

    p.mt-4(data-aos="fade-down") Un mismo punto puede tener un registro horizontal y otro vertical. Por ejemplo, al medir una compuerta se anotan el este y el norte para ubicarla en planta. También se registra la cota de su base para relacionarla con el fondo del canal. Identificar la parte exacta de la estructura que se midió permite repetir la observación en el mismo lugar.

    separador

    #t_3_2.titulo-segundo.color-acento-contenido
      h2
        | 3.2&nbsp;
        em Datum
        | , elipsoide y geoide

    p(data-aos="fade-down") La superficie de la Tierra presenta irregularidades. Para calcular posiciones y alturas se utilizan referencias que cumplen funciones distintas. Los siguientes conceptos permiten entender cómo se relaciona una medición con el modelo sobre el cual se expresa:

    .row.justify-content-center.align-items-start.mt-4
      .col-lg-7
        AcordionA.acordion--cf10(tipo="b")
          .row(titulo="<em>Datum</em> geodésico")
            .col-12
              p.mb-0 Establece la referencia a la que se vinculan las coordenadas. Define cómo se sitúa y orienta el sistema respecto a la Tierra. En Colombia, MAGNA-SIRGAS es el marco geodésico de referencia en el que se apoya la proyección oficial Origen Nacional. Indicar que un dato se obtuvo con GNSS describe el método de medición. Registrar su marco de referencia permite interpretar las coordenadas obtenidas.
          .row(titulo="Elipsoide")
            .col-12
              p.mb-0 Es una superficie matemática regular que aproxima la forma de la Tierra. Sirve como referencia para calcular posiciones geográficas y para expresar la altura elipsoidal, representada por \(h\). Por ejemplo, una altura obtenida mediante GNSS puede estar referida al elipsoide y requerir una conversión antes de compararla con una altura física.
          .row(titulo="Geoide")
            .col-12
              p.mb-0 Es una superficie definida por el campo de gravedad terrestre que se aproxima al nivel medio del mar y se prolonga bajo los continentes. Su forma es irregular. La separación entre el geoide y el elipsoide se conoce como ondulación geoidal y se representa mediante \(N\). Este concepto ayuda a entender por qué una altura elipsoidal y una altura física pueden tener valores diferentes para el mismo punto.
      .col-lg-3.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-3.png" style="width: 292px").m-auto

    p.mt-4(data-aos="fade-down") La siguiente figura representa un punto del terreno y las superficies que sirven de referencia para sus alturas. La distancia identificada con \(h\) parte del elipsoide, mientras que \(H\) parte del geoide en este esquema conceptual. La separación entre ambas superficies se identifica con \(N\):

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 5.
          span Superficies de referencia para las alturas topográficas
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t3/figura-5-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t3/figura-5.svg" alt="Figura 5 que muestra un punto sobre el terreno y distingue la altura elipsoidal, la altura física y la separación entre el geoide y el elipsoide.").w-100

    p.mt-4(data-aos="fade-down")
      | Para obtener alturas físicas a partir de alturas elipsoidales GNSS en Colombia, el IGAC adoptó el&nbsp;
      b modelo cuasigeoidal QGeoidCOL2023
      |  mediante la Resolución 515 de 2026. En una aplicación de campo, se utiliza el valor que el modelo proporciona para la ubicación del punto. La relación práctica es \(H \approx h - N\), donde \(N\) es el valor interpolado del modelo. El registro debe indicar qué modelo se utilizó y qué tipo de altura se reporta.

    separador

    #t_3_3.titulo-segundo.color-acento-contenido
      h2 3.3 Cota, altura y origen

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p La cota es el valor vertical asignado a un punto respecto a una referencia definida. En un trabajo interno de nivelación, se puede asignar una cota de 100,000 m a un punto estable de la finca y calcular las cotas de los demás puntos a partir de él. Esa asignación constituye una referencia vertical local. Si el proyecto requiere alturas vinculadas a una red de control vertical, se debe establecer la conexión con un punto cuya altura de referencia sea conocida.
        .bg-2.p-4
          p.mb-0 El desnivel es la diferencia entre las cotas de dos puntos expresadas respecto a la misma referencia. Su signo depende del sentido del recorrido. Si se resta la cota de A a la de B, un resultado positivo indica que B está más alto que A. Un resultado negativo indica que B está más bajo. Para obtener la pendiente, también se necesita la distancia horizontal entre los puntos.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-4.png" style="width: 397px").m-auto

    p.mt-4(data-aos="fade-down") El origen horizontal sirve de base para definir las coordenadas en planta. Puede corresponder a un punto elegido para un sistema local o a los parámetros establecidos por una proyección cartográfica. La referencia vertical cumple otra función. Por ejemplo, un mojón puede tener coordenadas este y norte conocidas dentro de un sistema proyectado y, al mismo tiempo, una cota local asignada para una obra. Conviene registrar ambas referencias por separado.

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t3/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Ejemplo de cálculo de cotas locales

    .bg-6.p-4(data-aos="fade-down")
      p En una finca se asigna al mojón BM-1 una cota de 100,000 m. La nivelación indica que P1 está 0,735 m por debajo del mojón y que P2 está 1,210 m por encima. A partir de esas observaciones se obtienen las siguientes cotas y el desnivel entre los puntos:
      .row.justify-content-center
        .col-lg-10
          .bg-2.p-3
            .tarjeta.tarjeta--blanca.r-10.p-4
              p.text-center(style="font-size: 1.5em")
                b Cota de P1. 100,000 m − 0,735 m = 99,265 m.
              p.text-center(style="font-size: 1.5em")
                b Cota de P2. 100,000 m + 1,210 m = 101,210 m.
              p.text-center.mb-0(style="font-size: 1.5em")
                b Desnivel de P1 a P2. 101,210 m − 99,265 m = +1,945 m.
      p.mt-4.mb-0 El resultado indica que P2 está 1,945 m por encima de P1. Si se invierte el sentido del recorrido, el desnivel es −1,945 m.

    separador

    #t_3_4.titulo-segundo.color-acento-contenido
      h2 3.4 Proyecciones cartográficas y conversiones

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        p Una proyección cartográfica es una relación matemática que permite representar posiciones de la tierra sobre un plano. Al trasladar una superficie curva a una representación plana, se introducen deformaciones que dependen de la proyección y del lugar. Por ello, si un proyecto exige alta precisión, se debe distinguir entre las distancias horizontales medidas en el terreno y las distancias calculadas a partir de coordenadas proyectadas.
        .cajon.color-primario.p-4
          p.mb-0 En Colombia, la Resolución IGAC 370 de 2021 establece MAGNA-SIRGAS / Origen Nacional, identificado con el código EPSG:9377, como el sistema oficial de coordenadas planas. Utiliza la proyección Transversa de Mercator y asigna al origen valores convencionales de falso este y falso norte. Estos valores forman parte de la definición del sistema y se incorporan al expresar las posiciones en metros.
        p.mt-4.mb-0 Antes de combinar datos de distintos orígenes, conviene identificar qué operación se necesita. La siguiente tabla ejemplifica cómo cambia el procedimiento según la información disponible y el resultado esperado:
      .col-lg-4.mt-4.mt-lg-0
        figure
          img(src="@/assets/curso/temas/t3/ilustracion-1.svg" style="width: 396px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 6.
          span Operaciones frecuentes con coordenadas y alturas topográficas
        .tabla-a.tabla--cf10.tabla--3col-b.color-acento-contenido
          table
            thead
              tr
                th Situación de trabajo
                th Operación necesaria
                th Comprobación antes de usar los resultados
            tbody
              tr
                td Se tienen latitudes y longitudes y se necesita elaborar un plano.
                td Identificar el sistema geográfico de origen y proyectar los datos al sistema plano requerido. Si los marcos de referencia difieren, aplicar también la transformación correspondiente.
                td Confirmar el orden de las coordenadas y verificar la ubicación de un punto conocido en el plano.
              tr
                td Se recibe un plano antiguo y se quiere integrar con datos en Origen Nacional.
                td Identificar el <em>datum</em> y la proyección del plano antiguo antes de convertir o transformar las coordenadas.
                td Comparar puntos reconocibles en ambos conjuntos de datos y revisar las diferencias.
              tr
                td Se tienen coordenadas locales y se quiere integrar el lote con otra cartografía.
                td Vincular el sistema local con el sistema de destino mediante puntos comunes identificados y medidos en ambos sistemas.
                td Comprobar la coincidencia con puntos adicionales y revisar las diferencias frente a la tolerancia del proyecto.
              tr
                td Se reciben alturas elipsoidales GNSS y se necesitan alturas físicas.
                td Aplicar el modelo vertical correspondiente a partir de la ubicación de cada punto.
                td Verificar el tipo de altura de entrada y, cuando sea posible, comparar el resultado con un punto de altura conocida.

    p.mt-4(data-aos="fade-down") Por ejemplo, si un plano anterior de la finca muestra valores de este y norte en metros, el primer paso es revisar su rótulo, sus metadatos o sus registros de campo para identificar el sistema de origen. Una vez identificado, se puede utilizar un programa de topografía, un sistema de información geográfica o una herramienta del IGAC para realizar la operación correspondiente. La revisión de un punto conocido ayuda a comprobar que los datos se transformaron correctamente.

    separador

    #t_3_5.titulo-segundo.color-acento-contenido
      h2 3.5 Triangulación, azimut, rumbo y contraazimut

    .row.align-items-start(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t3/foto-5.png" style="width: 396px").m-auto
      .col-lg-8
        .bg-1.p-4
          p.mb-0
            | La&nbsp;
            b triangulación
            |  permite determinar posiciones mediante relaciones geométricas entre triángulos. En un caso sencillo, se parte de dos puntos conocidos que forman una base. Desde cada extremo se observa un tercer punto. La longitud de la base y los ángulos observados permiten calcular su posición relativa. Este principio se puede aplicar para ubicar un detalle visible al otro lado de un canal desde dos estaciones instaladas en la orilla accesible.
        p.mt-4.mb-0 En una planta topográfica, la dirección de un alineamiento puede expresarse de distintas maneras. Las siguientes definiciones muestran cómo se toma la referencia angular en cada caso:

    .row.justify-content-center.g-0.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-6.p-4
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t3/icono-azimut.svg" style="width: 61px")
            .col
              p
                b Azimut
              p.mb-0 Ángulo horizontal medido en sentido horario desde el norte de referencia hasta la dirección de la línea. Se expresa entre 0° y menos de 360°.
        .bg-2.p-4
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t3/icono-rumbo.svg" style="width: 61px")
            .col
              p
                b Rumbo
              p.mb-0 Ángulo horizontal de 0° a 90° que se mide desde el norte o el sur hacia el este o el oeste, según el cuadrante. Las direcciones que coinciden con los ejes cardinales se indican con N, E, S u O.
        .bg-6.p-4
          .row.align-items-start
            .col-auto
              figure
                img(src="@/assets/curso/temas/t3/icono-contra-azimut.svg" style="width: 61px")
            .col
              p
                b Contraazimut
              p.mb-0 Azimut de la misma línea en sentido contrario. Se obtiene sumando 180° al azimut de ida si es menor que 180°, o restando 180° si es igual o mayor que ese valor.

    p.mt-4(data-aos="fade-down") Complementando lo anterior, la siguiente figura muestra el alineamiento A–B en el cuadrante sureste. El azimut se mide desde el norte y el rumbo desde el sur hacia el este. Ambas lecturas describen la misma dirección:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Figura 6.
          span Azimut y rumbo de un alineamiento hacia el sureste
        figure
          img.d-block.d-md-none.m-auto(src="@/assets/curso/temas/t3/figura-6-m.svg" alt="" style="width: 400px")
          img.d-none.d-md-block(src="@/assets/curso/temas/t3/figura-6.svg" alt="Figura 6 que relaciona el alineamiento A–B hacia el sureste, con un azimut de 125° desde el norte y un rumbo S 55° E desde el sur.").w-100

    p.mt-4(data-aos="fade-down") Para convertir un azimut en rumbo, primero se determina el cuadrante. La siguiente tabla muestra la operación correspondiente para las direcciones ubicadas entre los ejes cardinales. En ella, \(A_z\) representa el azimut:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido
          h5 Tabla 7.
          span Conversión de azimut a rumbo según el cuadrante
        .tabla-a.tabla--cf10.tabla--3col-b.color-acento-contenido
          table
            thead
              tr
                th Cuadrante
                th Intervalo del azimut
                th Expresión del rumbo
            tbody
              tr
                td Noreste (NE).
                td Mayor que 0° y menor que 90°.
                td N \(A_z\) E
              tr
                td Sureste (SE).
                td Mayor que 90° y menor que 180°.
                td S \((180°-A_z)\) E
              tr
                td Suroeste (SO).
                td Mayor que 180° y menor que 270°.
                td S \((A_z-180°)\) O
              tr
                td Noroeste (NO).
                td Mayor que 270° y menor que 360°.
                td N \((360°-A_z)\) O

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.p-4
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t3/icono-1.svg" style="width: 84px")
            .col
              p
                b Ejemplo de ida y retorno por un mismo alineamiento
              p Si el azimut de A hacia B es de 125°, la dirección está en el cuadrante sureste. El rumbo se obtiene restando 125° de 180°, lo que da S 55° E. Para expresar la dirección de B hacia A, se suman 180° al azimut de ida. El contra azimut es 305° y su rumbo es N 55° O.
              p.mb-0 Si la distancia horizontal de A a B es de 100,00 m, al aplicar las relaciones trigonométricas del tema 1 se obtiene un cambio de +81,92 m en el este y −57,36 m en el norte. El signo positivo indica desplazamiento hacia el este y el negativo, hacia el sur. Ambos resultados coinciden con la ubicación de B en el cuadrante sureste.

    separador

    #t_3_6.titulo-segundo.color-acento-contenido
      h2 3.6 Puntos de control, red geodésica y materialización

    .row.align-items-start(data-aos="fade-down")
      .col-lg-8
        .cajon.color-primario.p-4
          p.mb-0 Un punto de control es una referencia cuya posición horizontal, altura o ambas se han determinado con la calidad requerida para un levantamiento. Un punto con coordenadas planas conocidas puede servir para orientar el trabajo en planta. Un punto con altura conocida permite iniciar o comprobar una nivelación. Este último se conoce como banco de nivel o BM, por la expresión inglesa <em>bench mark</em>.
        p.mt-4.mb-0 La Red Geodésica Nacional del IGAC ofrece referencias para vincular los levantamientos a sistemas conocidos. Su visor permite consultar, entre otras, la red activa de estaciones GNSS de operación continua, la red pasiva de vértices materializados en el terreno y la red de control vertical con puntos de altura determinada mediante nivelación geodésica. La referencia se selecciona según el tipo de información que exige el proyecto.
      .col-lg-4.mt-4.mt-lg-0
        figure
          img.r-10(src="@/assets/curso/temas/t3/foto-6.png" style="width: 396px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1
          .row.g-0.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/temas/t3/foto-7.png" style="width: 292px")
            .col
              .p-4
                figure.mb-3
                  img(src="@/assets/curso/temas/t3/icono-2.svg" style="width: 80px")
                p.mb-0 Materializar un punto consiste en identificar físicamente el lugar exacto al que corresponden sus coordenadas o su altura. En una finca se puede utilizar un mojón de concreto con un pin metálico en el centro. El punto debe ubicarse en un sitio estable, accesible y protegido del tránsito de maquinaria o de las labores que puedan desplazarlo. Cuando se va a observar con GNSS, también se debe revisar la visibilidad del cielo.

    p.mt-4(data-aos="fade-down") Una vez materializado el punto de control, se registra la información necesaria para localizarlo, identificar su referencia y comprobar su estado en futuras jornadas de campo. A continuación, se presentan los seis campos de la ficha que se utilizan para documentarlo y su aplicación:

    .row.justify-content-center.mt-4
      .col-lg-10
        ImagenInfografica.img-infografica--cf10.color-acento-contenido.d-none.d-md-block
          template(v-slot:imagen)
            figure
              img(src="@/assets/curso/temas/t3/infografica.svg" alt="").w-100
          .tarjeta.color-secundario.p-3(x="13.3%" y="15.3%" numero="+")
            .h5.mb-2 Identificación y función
            p.mb-0 BM-3. Punto de control vertical para el perfil longitudinal de un canal.
          .tarjeta.color-secundario.p-3(x="86.7%" y="15.3%" numero="+")
            .h5.mb-2 Referencia vertical
            p.mb-0 Cota local asignada de 100,000 m.
          .tarjeta.color-secundario.p-3(x="13.3%" y="39.1%" numero="+")
            .h5.mb-2 Ubicación
            p.mb-0 Sector alto, aproximadamente a 5 m al norte de la compuerta principal, fuera de la franja de tránsito de maquinaria.
          .tarjeta.color-secundario.p-3(x="86.7%" y="39.1%" numero="+")
            .h5.mb-2 Posición horizontal
            p.mb-0 Se registra la ubicación del mojón mediante referencias de campo o coordenadas. Cuando se utilizan coordenadas, se indica el sistema de referencia en el que se expresan.
          .tarjeta.color-secundario.p-3(x="13.3%" y="62.9%" numero="+")
            .h5.mb-2 Materialización
            p.mb-0 Mojón de concreto con pin metálico. La cota corresponde a la parte superior del pin.
          .tarjeta.color-secundario.p-3(x="86.7%" y="62.9%" numero="+")
            .h5.mb-2 Evidencias y verificación
            p.mb-0 Croquis de acceso, fotografía general, fotografía de la marca y registro de la fecha y del responsable de la comprobación.
        figure.d-md-none
          img(src="@/assets/curso/temas/t3/infografica-m.svg" alt="Los seis campos de la ficha de un punto de control: identificación y función, ubicación, materialización, referencia vertical, posición horizontal, y evidencias y verificación.").w-100

    p.mt-4(data-aos="fade-down") ¿Qué ocurre si una estaca desaparece entre dos visitas al mismo lote? El siguiente caso muestra cómo un punto de control permite recuperar la referencia del levantamiento después del paso de la maquinaria:

    figure.mt-4(data-aos="fade-down")
      .video
        iframe(width="560" height="315" src="https://www.youtube.com/embed/T5o238pd7KI?si=QHCpx9YUDCrpyIyS" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
