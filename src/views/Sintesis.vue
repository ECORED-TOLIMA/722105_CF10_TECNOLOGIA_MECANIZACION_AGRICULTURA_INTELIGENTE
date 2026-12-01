<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    p(data-aos="fade-down")
      | El componente formativo aborda el procesamiento, la validación y la mejora del levantamiento topográfico de terrenos agrícolas a partir de las mediciones de campo. Comprende la organización de los registros, la revisión de los datos y el cálculo de cotas, pendientes, perfiles, curvas de nivel y volúmenes de corte y relleno. Asimismo, desarrolla el uso de herramientas cartográficas y de&nbsp;
      em software
      |  topográfico para elaborar e interpretar planos altimétricos y planimétricos. Integra el análisis de errores, precisión y exactitud para verificar que los resultados cumplan las tolerancias y los requerimientos técnicos del proyecto. También contempla el replanteo de puntos y cotas en el terreno y la elaboración del informe altimétrico. Finalmente, a partir de los hallazgos del informe, se aplican acciones de mejora y se verifica su efecto en la calidad del levantamiento.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/sintesis.svg" alt="El mapa sintetiza la planeación y ejecución del levantamiento topográfico de terrenos agrícolas en cinco temas que abarcan la geometría y trigonometría aplicadas a la topografía, los fundamentos y tipos de levantamientos topográficos, las coordenadas y sistemas de referencia, el manejo de equipos topográficos como el GNSS y el láser, y los métodos de nivelación. Estos contenidos se articulan para organizar el trabajo de campo y seleccionar los equipos y métodos de medición según las condiciones del terreno y la precisión requerida.").w-100

    .row.justify-content-center.mt-5
      .col-auto
        a.anexo(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
