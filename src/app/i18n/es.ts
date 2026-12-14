/**
 * Textos en español. Este archivo define la forma del diccionario: en.ts tiene que
 * tener exactamente las mismas claves (TypeScript avisa si falta alguna).
 * Las listas van en el mismo orden que los datos de cada componente (imágenes, enlaces).
 */

/** A service: card summary plus the full content shown in its detail dialog. */
export interface ServiceText {
  title: string;
  text: string;
  alt: string;
  intro?: string[];
  items?: { title: string; text: string }[];
  lists?: { title: string; items: string[] }[];
}

/** A success case: card summary plus the full description shown in its detail dialog. */
export interface CaseText {
  title: string;
  industry: string;
  duration: string;
  summary: string;
  description: string[];
  alt: string;
}

export const es = {
  meta: {
    title: 'Servicios Industriales San José',
    description:
      'Ingeniería, montajes eléctricos, diseño y armado de tableros, mediciones y ensayos, provisión de personal y capacitaciones para la industria y la minería del norte argentino.',
  },

  skipLink: 'Saltar al contenido',

  header: {
    home: 'Servicios Industriales San José, inicio',
    nav: 'Principal',
    links: ['INICIO', 'SERVICIOS', 'QUIÉNES SOMOS', 'CASOS'],
    contact: 'CONTACTO',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    darkMode: 'Modo oscuro',
  },

  hero: {
    titleMain: 'Servicios Industriales',
    subtitle: 'Más de 10 años brindando servicios y soluciones',
    ctaPrimary: 'Solicitar presupuesto',
    ctaSecondary: 'Ver servicios',
    play: 'Reproducir video',
    pause: 'Pausar video',
    showVideo: (n: number) => `Ver video ${n}`,
    years: ['años de', 'experiencia'],
    live: 'Atención 24/7',
    liveDetail: 'Emergencias eléctricas',
  },

  // textos del modal de detalle (servicios y casos)
  detail: {
    close: 'Cerrar',
    open: 'Ver detalle',
    whatsapp: 'Consultar por WhatsApp',
    whatsappMessage: (topic: string) => `Hola, quisiera consultar por: ${topic}.`,
    gallery: 'Fotos del proyecto',
    photo: (title: string, n: number) => `${title}: foto ${n}`,
  },

  services: {
    title: 'Especialistas en Servicios Industriales',
    items: [
      {
        title: 'Ingeniería',
        text: 'Análisis y diseño ingenieril, automatización de máquinas, reingeniería de sistemas de control y relevamientos eléctricos e instrumentales.',
        alt: 'Casco de seguridad y planos de ingeniería sobre una mesa de trabajo',
        items: [
          {
            title: 'Análisis y diseño ingenieril',
            text: 'Soluciones a medida para tus proyectos industriales. Nuestro equipo de ingenieros analiza en detalle tus necesidades y desarrolla diseños que maximizan la eficiencia y garantizan la seguridad de tus instalaciones, con los más altos estándares de calidad. Elaboramos procedimientos y documentación industrial.',
          },
          {
            title: 'Automatización de máquinas',
            text: 'Diseñamos e implementamos sistemas de control para máquinas industriales, logrando operaciones más rápidas, precisas y rentables, con foco en reducir costos operativos y aumentar la confiabilidad.',
          },
          {
            title: 'Reingeniería de sistemas de control',
            text: 'Optimizamos y actualizamos tus sistemas de control integrando las últimas tecnologías, para mejorar su rendimiento, reducir el tiempo de inactividad y adaptarlos a las necesidades de tu industria.',
          },
          {
            title: 'Relevamientos eléctricos e instrumentales',
            text: 'Relevamos tus instalaciones con tecnología de punta para contar con información precisa y actualizada, identificar oportunidades de mejora y garantizar que tus sistemas operen de manera segura y eficiente.',
          },
        ],
      },
      {
        title: 'Montajes Eléctricos',
        text: 'Montaje de antenas y torres de comunicación, instalación de paneles solares y acometidas de equipos de comunicación.',
        alt: 'Técnico instalando paneles solares sobre un techo industrial',
        items: [
          {
            title: 'Montaje y conexionado de antenas de comunicación',
            text: 'Instalación precisa y segura de antenas de comunicación para una conectividad estable y eficiente, a cargo de un equipo técnico capacitado en los más altos estándares de calidad.',
          },
          {
            title: 'Montaje de torres de comunicación',
            text: 'Soluciones integrales desde la planificación hasta la ejecución: estructuras robustas, confiables y diseñadas para resistir las condiciones más exigentes, optimizando la cobertura y el rendimiento.',
          },
          {
            title: 'Montaje e instalación de paneles solares',
            text: 'Sistemas solares eficientes que reducen los costos energéticos y promueven un futuro más limpio.',
          },
          {
            title: 'Acometidas de equipos de comunicación',
            text: 'Conexionado y puesta en funcionamiento de equipos de comunicación, con una integración óptima con tus sistemas existentes y máxima durabilidad.',
          },
        ],
      },
      {
        title: 'Diseño y Armado de Tableros',
        text: 'Tableros de control e instrumentación, distribución, potencia, protección y medición, y transferencia, fabricados a medida.',
        alt: 'Técnicos trabajando en el armado de tableros eléctricos',
        items: [
          {
            title: 'Tableros de control e instrumentación',
            text: 'Tableros personalizados para el control y monitoreo de procesos industriales, con precisión y eficiencia en la gestión de tus operaciones.',
          },
          {
            title: 'Tableros de distribución',
            text: 'Distribución confiable y segura de la energía, con tableros diseñados según las normativas vigentes y adaptados a tus necesidades.',
          },
          {
            title: 'Tableros de control de potencia',
            text: 'Tableros especializados para el control y regulación de sistemas de alta potencia, robustos y eficientes para entornos industriales exigentes.',
          },
          {
            title: 'Tableros de protección y medición',
            text: 'Protegen tus instalaciones eléctricas y aseguran mediciones precisas, minimizando riesgos y optimizando el rendimiento.',
          },
          {
            title: 'Tableros de transferencia',
            text: 'Tableros de transferencia automáticos y manuales que garantizan la continuidad operativa ante interrupciones del suministro eléctrico.',
          },
        ],
      },
      {
        title: 'Mediciones y Ensayos',
        text: 'Instalación de instrumentos de medición y adquisición de datos, pruebas de aislación, medición de puesta a tierra y calibración.',
        alt: 'Técnico midiendo un tablero eléctrico con un multímetro',
        items: [
          {
            title: 'Instrumentos de medición de tensión y corriente',
            text: 'Instalamos equipos precisos para medir los parámetros eléctricos esenciales y monitorear tus sistemas de forma confiable.',
          },
          {
            title: 'Equipos de comando y adquisición de datos',
            text: 'Integramos soluciones para adquirir y gestionar datos en tiempo real, con un control efectivo y automatizado de tus procesos.',
          },
          {
            title: 'Pruebas de resistencia de aislación',
            text: 'Evaluamos el estado del aislamiento eléctrico para detectar posibles fallas y garantizar la seguridad operativa.',
          },
          {
            title: 'Medición de puesta a tierra',
            text: 'Comprobamos la eficacia de los sistemas de puesta a tierra, asegurando el cumplimiento de normativas y la protección de equipos y personas.',
          },
          {
            title: 'Calibración de instrumentos',
            text: 'Calibración de alta precisión para que tus instrumentos operen con exactitud según los estándares más exigentes.',
          },
        ],
      },
      {
        title: 'Provisión de Personal',
        text: 'Técnicos e ingenieros calificados para tareas específicas o para acompañar proyectos de corto y largo plazo.',
        alt: 'Equipo de técnicos industriales con elementos de protección personal',
        intro: [
          'Ofrecemos soluciones integrales de provisión de personal especializado para proyectos industriales. Nuestro equipo está compuesto por técnicos e ingenieros altamente capacitados, seleccionados para cumplir con los más altos estándares de calidad y seguridad.',
          'Brindamos personal para tareas específicas o apoyo en proyectos a corto y largo plazo, con un desempeño eficiente y adaptado a las necesidades de tu empresa.',
        ],
        lists: [
          {
            title: 'Perfiles disponibles',
            items: [
              'Oficial eléctrico',
              'Oficial instrumentista',
              'Oficial mecánico',
              'Oficial lubricador',
              'Oficial soldador',
              'Oficial cañista',
              'Oficial montador',
              'Oficial andamista',
              'Oficial señalero / rigger',
              'Oficial pintor',
              'Medio oficial amolador',
              'Operador de equipos',
              'Ayudante',
              'Pañolero',
              'Técnico en H&S',
              'Supervisor',
              'Personal de oficina técnica',
              'Personal de calidad',
            ],
          },
        ],
      },
      {
        title: 'Capacitaciones',
        text: 'Nuestro Centro de Capacitación Industrial (C.C.I.S.J) forma equipos de trabajo online, en nuestras instalaciones o en tu planta.',
        alt: 'Instructor explicando un tablero de control con PLC en el aula de capacitación',
        intro: [
          'Contamos con nuestro propio Centro de Capacitación Industrial (C.C.I.S.J), con programas diseñados para potenciar las habilidades técnicas y profesionales de trabajadores e instituciones. Nuestros disertantes son profesionales expertos en sus áreas, y cada curso combina teoría y práctica aplicada a las necesidades reales de la industria.',
          'Al finalizar entregamos certificado de participación y analítico, que refleja el desempeño del alumno y valida los conocimientos adquiridos.',
        ],
        items: [
          { title: 'Online', text: 'Aprendé desde cualquier lugar a través de plataformas virtuales.' },
          { title: 'Presencial', text: 'En nuestras instalaciones, equipadas para una formación práctica.' },
          { title: 'In situ', text: 'Directamente en tus instalaciones, con un enfoque adaptado a tu entorno de trabajo.' },
        ],
        lists: [
          {
            title: 'Algunas de nuestras capacitaciones',
            items: [
              'Instrumentación industrial',
              'Instrumentación aplicada a la minería de litio',
              'Programación de PLC',
              'Electricidad industrial',
              'Seguridad e higiene',
            ],
          },
        ],
      },
    ] as ServiceText[],
  },

  trusted: {
    label: 'Empresas que confían en nosotros',
    pause: 'Pausar desplazamiento',
    resume: 'Reanudar desplazamiento',
  },

  about: {
    title: 'Acerca de Servicios Industriales',
    intro:
      'Somos una empresa del norte argentino con una amplia trayectoria que respalda nuestro compromiso con la industria. Brindamos servicios y soluciones industriales confiables y adaptadas a las necesidades de cada cliente, combinando experiencia, profesionalismo y un enfoque en la mejora continua.',
    commitment:
      'Con raíces firmes en nuestra comunidad, seguimos creciendo como un referente en el sector industrial.',
    specialties: [
      'Ingeniería y automatización',
      'Montajes eléctricos',
      'Diseño y armado de tableros',
      'Mediciones y ensayos',
      'Provisión de personal especializado',
      'Capacitaciones (C.C.I.S.J)',
    ],
    imageAlt: 'Técnicos de Servicios San José armando un tablero eléctrico en el taller',
    quality: 'Calidad y confianza',
    qualityDetail: 'Normas de seguridad industrial',
    years: ['años junto a', 'la industria'],
  },

  cases: {
    title: 'Proyectos que',
    titleAccent: 'hablan por nosotros',
    intro:
      'Acompañamos a empresas de distintos sectores, desde grandes operaciones mineras y cementeras hasta emprendimientos en crecimiento: el tamaño de la industria no limita nuestro compromiso ni nuestra capacidad de respuesta.',
    stats: [
      { value: '6', label: 'subestaciones normalizadas en interior mina' },
      { value: '5 km', label: 'de cable de puesta a tierra tendido' },
      { value: '+600 h', label: 'mensuales de personal técnico provisto' },
    ],
    industryLabel: 'Industria',
    durationLabel: 'Duración',
    open: 'Ver caso',
    items: [
      {
        title: 'Normalización de subestaciones en interior mina',
        industry: 'Minería metalífera',
        duration: '4 meses',
        summary:
          'Normalización y estandarización de seis subestaciones eléctricas en interior mina, combinando trabajos civiles, eléctricos y de seguridad industrial.',
        description: [
          'Llevamos a cabo la normalización y estandarización de seis subestaciones eléctricas en interior mina, con un proyecto integral que combinó trabajos civiles, eléctricos y de seguridad industrial.',
          'Construimos pisos técnicos en los recintos de transformadores para asegurar la estabilidad de los equipos, colocamos portones metálicos para el control de acceso e instalamos reflectores y luces de emergencia para cumplir con las normativas de seguridad.',
          'También realizamos el tendido de bandejas portacables para una canalización ordenada y segura, y el montaje de nuevas celdas de media tensión conectadas a los transformadores existentes. Todo en un entorno de alta exigencia operativa, entregando una infraestructura eléctrica confiable y alineada a los estándares de la industria minera.',
        ],
        alt: 'Portón metálico amarillo de una subestación eléctrica en interior mina con carteles de alta tensión',
      },
      {
        title: 'Tendido de cable desnudo de puesta a tierra',
        industry: 'Minería metalífera',
        duration: '1 mes',
        summary:
          'Tendido de 5 km de cable desnudo en interior mina para optimizar el sistema de puesta a tierra y proteger a personas y equipos.',
        description: [
          'Ejecutamos con éxito el tendido de 5 kilómetros de cable desnudo en interior mina para optimizar el sistema de puesta a tierra y garantizar la protección de personas y equipos frente a descargas eléctricas.',
          'El proyecto implicó superar los desafíos propios de la operatividad diaria en un entorno minero, como la coordinación con múltiples áreas de trabajo y la estricta gestión de riesgos. Gracias a un equipo altamente calificado y a una planificación minuciosa, las tareas se realizaron de forma segura y eficiente.',
        ],
        alt: 'Técnico con arnés tendiendo cable en un túnel de mina junto a una bobina de cobre',
      },
      {
        title: 'Instalación de jabalinas y medición de puesta a tierra',
        industry: 'Minería metalífera',
        duration: '1 mes',
        summary:
          'Instalación de decenas de jabalinas y medición del sistema de puesta a tierra, con reporte técnico entregado al cliente.',
        description: [
          'Instalamos decenas de jabalinas y medimos el sistema de puesta a tierra, reforzando la seguridad eléctrica en un entorno de alta exigencia operativa.',
          'El trabajo incluyó la colocación de jabalinas en puntos estratégicos, perforaciones para pozos realizadas por nuestro propio personal y la instalación de electrodos, jabalina-barro, pernos y mallas. Finalmente realizamos las mediciones con equipos certificados y entregamos un reporte técnico detallado, aplicando estrictos protocolos de seguridad y coordinación con las áreas de producción.',
        ],
        alt: 'Técnico instalando una cámara de inspección de jabalina en el piso de una mina',
      },
      {
        title: 'Normalización de tablero de potencia',
        industry: 'Agroindustria',
        duration: '4 días',
        summary:
          'Normalización del tablero de potencia de motores en una planta procesadora de legumbres, ejecutada en solo cuatro días.',
        description: [
          'Normalizamos el tablero de potencia de los motores en una planta agroindustrial dedicada al procesamiento de legumbres: limpieza integral, reordenamiento del cableado y reemplazo de los componentes dañados que comprometían la confiabilidad del sistema.',
          'Además megamos los motores para verificar su estado y reparamos los equipos en falla, asegurando la continuidad operativa. Entregamos un reporte detallado con el alcance de las tareas y recomendaciones de mantenimiento preventivo. En solo cuatro días, la planta recuperó la seguridad y eficiencia de su sistema eléctrico.',
        ],
        alt: 'Técnico con casco trabajando en un tablero eléctrico de potencia abierto',
      },
      {
        title: 'Capacitación en instrumentación para minería de litio',
        industry: 'Minería de litio',
        duration: '6 semanas',
        summary:
          'Curso online sobre el proceso del carbonato de litio, sus equipos y la instrumentación para su control, con prácticas en vivo.',
        description: [
          'Dictamos de manera online la capacitación "Instrumentación Aplicada a la Minería de Litio", un curso técnico para profesionales del sector y público general.',
          'La formación abordó el proceso de obtención de carbonato de litio mediante piletas de evaporación, los equipos que intervienen y los instrumentos necesarios para su control y automatización. También enseñamos los fundamentos de la instrumentación industrial, con prácticas en vivo con equipos reales y calibradores. Los participantes recibieron certificado de participación y un analítico con sus trabajos prácticos y evaluación final.',
        ],
        alt: 'Capturas de la capacitación online en instrumentación aplicada a la minería de litio',
      },
      {
        title: 'Provisión de personal especializado',
        industry: 'Cementera',
        duration: 'Contratos semestrales',
        summary:
          'Más de 600 horas mensuales de oficiales eléctricos y mecánicos para el mantenimiento de una reconocida planta cementera.',
        description: [
          'Prestamos de manera continua un servicio de provisión de personal técnico especializado para una reconocida industria cementera.',
          'Actualmente proveemos más de 300 horas mensuales de medio oficiales eléctricos y más de 300 horas mensuales de oficiales mecánicos, que realizan tareas de mantenimiento preventivo y correctivo en distintos sectores de la planta, bajo estrictos protocolos de seguridad y calidad. Con flexibilidad operativa y profesionalismo, contribuimos a la continuidad y eficiencia de una de las industrias más exigentes del país.',
        ],
        alt: 'Equipo de técnicos de Servicios San José con indumentaria de seguridad junto a una camioneta de la empresa',
      },
    ] as CaseText[],
  },

  whatsapp: {
    label: 'Escribinos por WhatsApp',
    message: 'Hola, quisiera hacer una consulta sobre sus servicios.',
  },

  footer: {
    logoAlt: 'Servicios Industriales San José',
    brandText: 'Servicios y soluciones industriales para la minería y la industria del norte argentino.',
    live: 'Atención 24/7',
    navTitle: 'Navegación',
    navLabel: 'Secciones',
    navLinks: ['Inicio', 'Servicios', 'Quiénes somos', 'Casos de éxito'],
    servicesTitle: 'Servicios',
    services: [
      'Ingeniería',
      'Montajes eléctricos',
      'Diseño y armado de tableros',
      'Mediciones y ensayos',
      'Provisión de personal',
      'Capacitaciones',
    ],
    contactTitle: 'Contacto',
    whatsapp: 'WhatsApp',
    rights: (year: number) => `© ${year} Servicios Industriales San José. Todos los derechos reservados.`,
    backToTop: 'Volver arriba ↑',
  },
};

export type Translation = typeof es;
