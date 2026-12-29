<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    p(data-aos="fade-down") El componente formativo aborda la planeación y ejecución del levantamiento topográfico de terrenos agrícolas mediante la aplicación de fundamentos de geometría y trigonometría. Comprende los tipos y métodos de levantamiento, los sistemas de coordenadas, las referencias geodésicas y la organización del trabajo de campo. Asimismo, desarrolla la selección, configuración, calibración y operación de equipos topográficos, sistemas GNSS, equipos láser y drones. Finalmente, contempla la aplicación de métodos de nivelación óptica, satelital y manual, de acuerdo con las características del terreno, los requerimientos técnicos y la normativa aplicable.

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
