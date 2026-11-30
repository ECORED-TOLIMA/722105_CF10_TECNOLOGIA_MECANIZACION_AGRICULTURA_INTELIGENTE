<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5

    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    p.mt-4(data-aos="fade-down") Antes de nivelar un lote para arroz, trazar curvas a nivel en una ladera cafetera o diseñar un canal de riego, es necesario conocer la forma del terreno. El levantamiento topográfico permite determinar la ubicación y la altura de los puntos, medir distancias y ángulos e identificar pendientes. Estas mediciones sirven de base para planear obras de riego, drenaje y conservación de suelos.

    .row.align-items-start.mt-4(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/intro/foto-1.png" style="width: 396px").m-auto
      .col-lg-8
        .cajon.color-secundario.p-4
          p.mb-0 La calidad del trabajo de campo depende de elegir el método y los equipos según las características del terreno, la finalidad del levantamiento y los requerimientos técnicos. También es necesario definir el sistema de referencia, organizar el trabajo de la cuadrilla y comprobar que los instrumentos estén en condiciones de uso antes de iniciar las mediciones.
        p.mt-4 En este componente formativo se estudiarán los fundamentos de geometría y trigonometría, los tipos de levantamiento, la normativa aplicable y los sistemas de coordenadas. También se abordarán la selección y el uso de equipos topográficos, incluidos los sistemas GNSS y láser, así como los métodos de nivelación óptica, satelital y manual. Estos conocimientos permitirán planear y ejecutar el levantamiento y obtener las mediciones que se procesarán en el siguiente componente.
        p.mb-0 Para complementar la comprensión de los temas abordados, se recomienda consultar el video que acompaña este componente:

    figure.mt-4(data-aos="fade-down")
      .video
        iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
