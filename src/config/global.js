export default {
  global: {
    Name: 'Planeación y ejecución del levantamiento topográfico de terrenos agrícolas',
    Description:
      'El componente formativo desarrolla los fundamentos de geometría, trigonometría, topografía y sistemas de referencia necesarios para planear y ejecutar levantamientos en terrenos agrícolas. Aborda la selección y el uso de equipos topográficos, incluidos GNSS y láser, así como la aplicación de métodos de nivelación conforme a los requerimientos técnicos y la normativa aplicable.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Geometría y trigonometría aplicadas a la topografía',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Geometría: concepto, tipos y elementos básicos',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Ángulos y distancias',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Funciones trigonométricas',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Polígonos, áreas y volúmenes',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Unidades de medida y conversiones',
            hash: 't_1_5',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Topografía y levantamientos topográficos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Topografía: concepto, características y finalidad',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Clasificación de la topografía',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Aplicaciones y equipos de la topografía',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Normativa del IGAC aplicable a la topografía',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Levantamientos topográficos: concepto, tipos y alcance',
            hash: 't_2_5',
          },
          {
            numero: '2.6',
            titulo:
              'Metodologías, tecnología, altimetría, planimetría y aplicaciones en ladera',
            hash: 't_2_6',
          },
          {
            numero: '2.7',
            titulo:
              'Planeación del levantamiento y organización de la cuadrilla',
            hash: 't_2_7',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Coordenadas y sistemas de referencia',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Coordenadas: concepto, tipos y sistemas',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Datum, elipsoide y geoide',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Cota, altura y origen',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Proyecciones cartográficas y conversiones',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Triangulación, azimut, rumbo y contra azimut',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Puntos de control, red geodésica y materialización',
            hash: 't_3_6',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Equipos topográficos, GNSS y láser',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Equipos: concepto, tipos, finalidad y clasificación',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Componentes, accesorios, firmware y ficha técnica',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo:
              'Montaje, nivelación, calibración, tolerancias y cuidado de los equipos',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo:
              'GNSS en topografía: constelaciones, segmentos y vulnerabilidad',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Técnicas de corrección: RTK, RTX y NTRIP',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo:
              'Equipo láser: concepto, funcionamiento, componentes y operación',
            hash: 't_4_6',
          },
          {
            numero: '4.7',
            titulo: 'Drones y fotogrametría en la topografía agrícola',
            hash: 't_4_7',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Métodos de nivelación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo:
              'Nivelación con sistemas ópticos: concepto, partes y configuración',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo:
              'Operación, calibración y aplicaciones de la nivelación óptica',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Nivelación con GNSS: concepto, configuración y operación',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Nivelación con sistemas manuales: concepto y partes',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo:
              'Calibración, operación y aplicaciones de los sistemas manuales',
            hash: 't_5_5',
          },
          {
            numero: '5.6',
            titulo: 'Selección del método de nivelación',
            hash: 't_5_6',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
        nombreRuta: 'glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/722105_CF10_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Altimetría',
      significado:
        'rama de la topografía que determina las alturas o cotas de los puntos del terreno.',
    },
    {
      termino: 'Azimut',
      significado:
        'ángulo horizontal que se mide en sentido horario desde el norte hasta una dirección. Se expresa desde 0° hasta menos de 360°.',
    },
    {
      termino: 'Cota',
      significado:
        'altura de un punto respecto a un plano o una superficie de referencia.',
    },
    {
      termino: 'Datum',
      significado:
        'referencia geodésica que define cómo se sitúa y orienta el modelo terrestre empleado para expresar coordenadas.',
    },
    {
      termino: 'Elipsoide',
      significado:
        'superficie matemática que aproxima la forma de la tierra y sirve de referencia para las alturas que proporciona el GNSS.',
    },
    {
      termino: 'Geoide',
      significado:
        'superficie de igual potencial gravitatorio que se aproxima al nivel medio del mar y se prolonga bajo los continentes.',
    },
    {
      termino: 'GNSS',
      significado:
        'conjunto de sistemas globales de navegación por satélite que permiten determinar la posición de un punto.',
    },
    {
      termino: 'Nivelación',
      significado:
        'conjunto de procedimientos para determinar diferencias de altura entre puntos del terreno.',
    },
    {
      termino: 'NTRIP',
      significado:
        'protocolo que permite transmitir correcciones para el posicionamiento GNSS por internet.',
    },
    {
      termino: 'Planialtimetría',
      significado:
        'rama de la topografía que combina la posición horizontal y la altura de los puntos para representar el relieve, por ejemplo, mediante curvas de nivel.',
    },
    {
      termino: 'Planimetría',
      significado:
        'rama de la topografía que determina y representa la posición horizontal de los puntos del terreno.',
    },
    {
      termino: 'Precisión',
      significado:
        'grado de concordancia entre mediciones repetidas de una misma magnitud en condiciones definidas.',
    },
    {
      termino: 'Punto de control',
      significado:
        'punto estable, con coordenadas o cota conocidas, que sirve de referencia para las mediciones del levantamiento.',
    },
    {
      termino: 'Rumbo',
      significado:
        'ángulo horizontal de 0° a 90° que se mide desde el norte o el sur hacia el este o el oeste.',
    },
    {
      termino: 'Vista atrás',
      significado:
        'lectura en la mira sobre un punto de cota conocida que permite calcular la altura del instrumento en una nivelación geométrica.',
    },
  ],
  referencias: [
    {
      referencia:
        'Agencia Nacional de Tierras. (2025). <em>Realización de levantamientos topográficos por método indirecto: casos puntuales</em> (Instructivo GINFO-I-013, versión 5).',
      link: '',
    },
    {
      referencia:
        'Bundesamt für Kartographie und Geodäsie. (s. f.). <em>Ntrip – Networked Transport of RTCM via Internet Protocol.</em>',
      link: '',
    },
    {
      referencia:
        'Casanova Matera, L. (2002). <em>Topografía plana.</em> Universidad de Los Andes.',
      link: '',
    },
    {
      referencia:
        'European Union Agency for the Space Programme. (s. f.). <em>What is GNSS.</em>',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (2018). <em>Resolución 643 de 2018.</em>',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (2020). <em>Resolución 471 de 2020.</em>',
      link: '',
    },
    {
      referencia:
        'Instituto Geográfico Agustín Codazzi. (2021). <em>Resolución 370 de 2021.</em>',
      link: '',
    },
    {
      referencia:
        'International Rice Research Institute. (2013). <em>Laser leveling training manual.</em>',
      link: '',
    },
    {
      referencia:
        'Organización de las Naciones Unidas para la Alimentación y la Agricultura, &amp; Ministerio de Ambiente y Desarrollo Sostenible. (2018). <em>Guía de buenas prácticas para la gestión y uso sostenible de los suelos en áreas rurales.</em>',
      link: '',
    },
    {
      referencia: 'Trimble. (s. f.). <em>Servicio de corrección RTX.</em>',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Álvaro Puentes Molina',
          cargo: 'Instructor técnico',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Andrés Felipe Velandia Espitia',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑADOR Y DESARROLLADOR DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Juan Daniel Polanco Muñoz',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Manuel Felipe Echavarria Orozco',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Ernesto Navarro Jaimes',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'María Fernanda Pineda Mora',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Javier Mauricio Oviedo',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
