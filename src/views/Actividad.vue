<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    #Actividad
    ActividadController(:cuestionario="cuestionario")

</template>

<script>
//- GENERADO por `scripts/gen_actividad.py` desde `722105_CF10_AD.docx`.
//- No editar a mano: volver a correr el script si cambia el docx.
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Planeación y ejecución del levantamiento topográfico de terrenos agrícolas',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la aplicación de criterios técnicos para realizar levantamientos topográficos en terrenos agrícolas mediante ejercicios basados en situaciones de campo.',
      // el kit sólo muestra 10 de las 20: barajar es OBLIGATORIO
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      // `mensaje_final_*`, NO `mensaje_*`: es el nombre que lee
      // `actividadCuestionario/Actividad.vue` del kit (1.0.9). Con el nombre corto los dos
      // mensajes finales del docx no se pintan nunca y no salta ningún error.
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
      preguntas: [
        {
          id: 1,
          texto:
            'Entre dos puntos de una ladera, la distancia inclinada es de 15 m y el desnivel es de 9 m. ¿Cuál es la distancia horizontal entre los puntos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '6 m',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '12 m',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '18 m',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '24 m',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            'El fondo de una acequia desciende 45 cm en un tramo de 15 m horizontales. ¿Cuál es la magnitud de la pendiente?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '0,3 %',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '1,5 %',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '6 %',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '3 %',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            'Un lote tiene un área de 18.000 m². ¿A cuántas hectáreas equivale?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '1,8 ha',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: '0,18 ha',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '18 ha',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '180 ha',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            'Dos secciones consecutivas de un canal tienen áreas de corte de 0,80 m² y 1,60 m². Si están separadas por 8 m, ¿qué volumen de corte se estima mediante el método de las áreas medias?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '6,40 m³',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '12,80 m³',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '9,60 m³',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '19,20 m³',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            'Para diseñar el drenaje de un lote se requiere representar en un mismo plano los linderos y las diferencias de altura. ¿Qué rama de la topografía integra ambas mediciones?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Planimetría.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Altimetría.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Geodesia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Planialtimetría.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            'Antes de seleccionar los equipos y organizar la cuadrilla, ¿qué se debe definir al planear un levantamiento topográfico?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El número de estaciones y el orden del recorrido.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El propósito del levantamiento y la precisión requerida.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El modelo de equipo y la cantidad de baterías.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El número de integrantes y sus funciones en campo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            'Una cuadrilla instala la estación total en un punto desde el cual puede observar y medir varios vértices del lote. ¿Qué método planimétrico está aplicando?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Poligonal.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Intersección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Radiación.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Nivelación geométrica.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            '¿Qué entidad establece las especificaciones técnicas de la cartografía básica oficial en Colombia?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Instituto Geográfico Agustín Codazzi (IGAC).',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Agencia Nacional de Tierras (ANT).',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Instituto de Hidrología, Meteorología y Estudios Ambientales (IDEAM).',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Departamento Administrativo Nacional de Estadística (DANE).',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            '¿Qué superficie de referencia se aproxima al nivel medio del mar y se utiliza para relacionar las alturas elipsoidales con las alturas físicas?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El elipsoide.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El plano de proyección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El geoide.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El origen de coordenadas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            'Para comparar dos levantamientos realizados en distintas temporadas, ¿qué elementos permiten conservar las mismas referencias de posición y altura?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los puntos de control con coordenadas y cotas conocidas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Los puntos del lindero registrados únicamente en un croquis.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Las estaciones temporales ubicadas por facilidad de acceso.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Los puntos de detalle sin coordenadas ni cotas verificadas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            'El azimut de la dirección de A hacia B es de 45°. ¿Cuál es el contraazimut, medido de B hacia A?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '135°',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '180°',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '315°',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '225°',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            '¿Cómo se llama la proyección cartográfica basada en MAGNA-SIRGAS que se presenta como referencia para la cartografía oficial de Colombia?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Universal Transversa de Mercator.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Origen Nacional.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Mercator <em>Web</em>.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cónica Conforme de Lambert.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            'Un receptor GNSS obtiene por internet las correcciones de una red de estaciones de referencia. ¿Qué protocolo permite esa transmisión?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'NTRIP.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'RTK.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'RTX.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'UHF.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            '¿Qué función cumple el emisor rotatorio de un sistema de nivelación láser?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Medir distancias inclinadas mediante un prisma.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Recibir correcciones de una red satelital.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Generar un plano de referencia para el receptor.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Registrar la pendiente a partir de fotografías.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            'Cerca de una estructura metálica, parte de la señal satelital rebota antes de llegar al receptor GNSS. ¿Cómo se denomina este efecto?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Retraso atmosférico.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Multitrayecto.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Error de reloj.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Mala geometría satelital.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            '¿Qué producto de la fotogrametría con drones permite observar el lote en una imagen corregida geométricamente?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Modelo digital de elevación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Nube de puntos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Perfil longitudinal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Ortofoto.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            'En una nivelación geométrica, la cota del punto de referencia es de 100,00 m. La vista atrás es de 1,45 m y la vista adelante es de 0,90 m. ¿Cuál es la cota del nuevo punto?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '99,45 m',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '100,55 m',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '101,45 m',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '102,35 m',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Qué procedimiento se utiliza para verificar si la línea de mira de un nivel óptico requiere ajuste?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Prueba de las dos estacas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Medición de la altura del trípode.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Centrado de la burbuja circular.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Enfoque del retículo y de la mira.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            'Para calibrar un agronivel, se marca la posición de la plomada sobre el travesaño y luego se obtiene una segunda marca al intercambiar la posición de las patas. ¿Dónde se ubica la marca de nivel?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'En la primera marca de la plomada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'En la segunda marca de la plomada.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'En el extremo más alto del travesaño.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'En el punto medio entre ambas marcas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            'Se necesita medir rápidamente una cuadrícula de cientos de puntos en un lote agrícola extenso, con cielo despejado, cobertura para recibir correcciones y una tolerancia compatible con el método satelital. ¿Qué método conviene seleccionar?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nivelación geométrica con nivel óptico.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Nivelación manual con nivel de manguera.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Nivelación con GNSS en modo RTK.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Nivelación manual con agronivel.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! Se evidencia la comprensión de los fundamentos del levantamiento topográfico agrícola y de los criterios que orientan la planeación del trabajo de campo, la medición del terreno y la selección del método de nivelación.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
    },
  }),
}
</script>

<style lang="sass"></style>
