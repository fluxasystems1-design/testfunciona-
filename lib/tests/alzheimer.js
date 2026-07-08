export const testData = {
  id: 'alzheimer',
  tieneJuego: true,
  titulo: 'Test de riesgo de Alzheimer',
  iconoMarca: '🔬',
  simboloCover: 'Az',
  subtitulo:
    'Herramienta educativa preventiva sobre factores de riesgo y señales tempranas. No constituye diagnóstico clínico.',
  colorPrimario: '#1A4A2E',
  colorSecundario: '#2E7D52',
  colorResultadoFondo: '#E8F5EE',
  whatsapp: '573005480545',
  mensajeWa: () => 'Hola Dr. Bello, estoy interesado en el omega 3.',
  suplementoDestacado: {
    nombre: 'Omega 3 1000mg',
    slug: 'omega-3-1000mg',
    url: 'https://funciona-2.myshopify.com/products/omega-3-1000mg',
    descripcion:
      'Ácidos grasos EPA y DHA para apoyar la salud cerebral, la memoria y la función cognitiva a largo plazo.',
    nota: 'Dosis y duración según evaluación del Dr. Bello.',
    ctaLabel: 'Ver producto en FuncionA+',
    imagen: '/images/productos/omega-3-1000mg.jpeg',
  },
  duracionEtiqueta: '10 preguntas · lectura rápida',
  videos: [
    {
      title:
        'Tu clase gratuita: Lo que le está pasando a tu cerebro y cómo protegerlo',
      url: 'https://youtu.be/YUVOVSiF3aw',
      principal: true,
    },
    {
      title: 'Tu cerebro necesita Omega 3',
      url: 'https://youtu.be/ch6NOIN0hls',
    },
    {
      title: 'Los mejores suplementos para el cerebro (según la ciencia)',
      url: 'https://youtu.be/2oim7i7pRpQ',
    },
  ],
  coverTheme: 'neon-dark',
  coverAcento: '#4ADE80',
  coverFondo: '#050F12',
  coverBadge: 'Test interactivo',
  coverBenefits: [
    { icono: '⏱️', titulo: 'Rápido', desc: 'Menos de 3 minutos' },
    { icono: '🔒', titulo: 'Privado', desc: 'Tus datos son confidenciales' },
    {
      icono: '🎯',
      titulo: 'Personalizado',
      desc: 'Orientación basada en tus resultados',
    },
  ],
  coverTitulo:
    '¿Olvidas cosas con frecuencia, niebla mental o señales de memoria?',
  coverSubtitulo:
    'Reflexiona sobre memoria, hábitos y salud vascular con enfoque preventivo.',
  coverSubtituloHighlights: ['señales tempranas', 'preventivo'],
  coverFirma:
    'Un test diseñado por el Dr. Bello para ayudarte a proteger tu salud cognitiva.',
  coverLogo: '/images/logo.png',
  coverLogoAlt: 'FuncionA+',
  coverImagen: '/images/testmemoria.png',
  coverVideo:
    'https://res.cloudinary.com/dtqn1cqpj/video/upload/v1780883634/VID-20260605-WA0013_anxzhr.mp4',
  coverLegal:
    'Herramienta educativa preventiva. No es diagnóstico clínico. Ante dudas consulta al Dr. Bello.',
  coverImagenCss:
    'linear-gradient(135deg, rgba(26,74,46,0.92), rgba(46,125,82,0.55)), radial-gradient(circle at 60% 70%, rgba(255,255,255,0.24), transparent 55%)',
  coverFotoAlt:
    'Manos sosteniendo un crucigrama en papel de periódico, actividad vinculada a memoria y lenguaje.',
  coverFoto:
    'https://images.unsplash.com/photo-1626195205019-e39840c1df1c?auto=format&fit=crop&w=1600&q=85',
  categorias: [
    {
      rango: [0, 8],
      min: 0,
      max: 8,
      nivel: 'Riesgo bajo actual',
      etiqueta: 'Riesgo bajo actual',
      tituloCorto: 'Sin señales de alerta',
      textoPrincipal:
        'No presentas factores de riesgo significativos. Tu perfil actual es favorable.',
      recomendacion:
        'La prevención desde hoy es la mejor estrategia contra el Alzheimer.',
      avisoLimitaciones:
        'Antecedentes familiares o edad avanzada no se reflejan por completo en un solo cuestionario.',
      pasosSiguientes: [
        'El ejercicio aeróbico regular es el protector cerebral más potente.',
        'Mantén vida social activa — el aislamiento es un factor de riesgo.',
        'La dieta mediterránea reduce el riesgo de deterioro cognitivo.',
        'Consulta al Dr. Bello para un plan de salud cerebral preventivo.',
      ],
      ctaTexto: '¿Quieres proteger tu cerebro a largo plazo?',
      ctaSubtexto:
        'El Dr. Bello puede diseñar un plan preventivo personalizado basado en tu perfil.',
      recomendacionDoctor:
        'Tu perfil de riesgo actual es favorable, y eso es una buena noticia. La prevención cerebral empieza hoy: el omega 3 con buena concentración de DHA es uno de los suplementos que más recomiendo para proteger la memoria a largo plazo.',
      color: '#16a34a',
    },
    {
      rango: [9, 16],
      min: 9,
      max: 16,
      nivel: 'Factores de riesgo presentes',
      etiqueta: 'Factores de riesgo presentes',
      tituloCorto: 'Evaluación recomendada',
      textoPrincipal:
        'Presentas varios factores que merecen atención. La detección temprana marca la diferencia.',
      recomendacion:
        'Los factores de riesgo modificables pueden reducir el riesgo hasta un 40%.',
      avisoLimitaciones:
        'Síntomas nuevos bruscos o déficits focales requieren valoración presencial prioritaria.',
      pasosSiguientes: [
        'Agenda una evaluación cognitiva con el Dr. Bello.',
        'Controla presión arterial, glucosa y colesterol.',
        'Inicia actividad física aeróbica: caminar 30 min/día tiene impacto real.',
        'Mejora la higiene del sueño: horario fijo, sin pantallas 1 hora antes.',
      ],
      ctaTexto: 'El Dr. Bello puede evaluar tu riesgo real',
      ctaSubtexto:
        'Una evaluación temprana permite intervenir antes de que aparezcan síntomas.',
      recomendacionDoctor:
        'Varios de tus factores de riesgo son modificables, y el omega 3 1000 mg puede ser un aliado importante. En medicina funcional lo uso para apoyar la salud vascular y neuronal. Juntos podemos armar un plan más completo, pero este es un buen punto de partida.',
      color: '#d97706',
    },
    {
      rango: [17, 24],
      min: 17,
      max: 24,
      nivel: 'Varios factores de riesgo alto',
      etiqueta: 'Varios factores de riesgo alto',
      tituloCorto: 'Consulta prioritaria',
      textoPrincipal:
        'Presentas múltiples factores de riesgo. Una evaluación médica profesional es importante.',
      recomendacion:
        'La intervención temprana puede frenar significativamente el deterioro cognitivo.',
      avisoLimitaciones:
        'Este resultado no indica diagnóstico de demencia ni sustituye pruebas neuropsicológicas.',
      pasosSiguientes: [
        'Agenda una consulta con el Dr. Bello lo antes posible.',
        'Solicita una evaluación neuropsicológica completa.',
        'Controla urgentemente factores modificables: presión, glucosa, sueño.',
        'No ignores estos síntomas — tienen solución con intervención temprana.',
      ],
      ctaTexto: 'Habla con el Dr. Bello hoy',
      ctaSubtexto:
        'La evaluación temprana es fundamental. El Dr. Bello puede orientarte con un plan de acción.',
      recomendacionDoctor:
        'Presentas varios factores que me gustaría evaluar contigo pronto. Mientras coordinamos tu consulta, te comparto el omega 3 que utilizo en FuncionA+: tiene evidencia sólida para salud cerebral y cardiovascular. No es diagnóstico, pero sí una herramienta de apoyo que muchos de mis pacientes usan en protocolos preventivos.',
      color: '#dc2626',
    },
  ],
  preguntaIntro: {
    texto: 'Para ordenar mejor la lectura, ¿en qué grupo etario encajas mejor hoy?',
    opciones: ['18–30 años', '31–45 años', '46–60 años', '60+ años'],
  },
  preguntas: [
    {
      texto:
        '¿Con qué frecuencia olvidas información recién aprendida como nombres, citas o contraseñas?',
      subtexto:
        'Diferencia olvidos normales de distracción de olvidos sistemáticos.',
      tipo: 'personaje',
      animacion: 'olvido',
      imagen: '/images/alzheimer-avatar.png',
      opciones: [
        { texto: 'Casi nunca, recuerdo bien lo reciente', puntaje: 0 },
        { texto: 'Sí, me pasa con frecuencia', puntaje: 2 },
      ],
      sintomasList: [
        'Olvidas nombres de personas que acabas de conocer',
        'Pierdes el hilo de conversaciones recientes',
        'Olvidas citas o compromisos aunque los agendaste',
        'Repites preguntas sin recordar haberlas hecho antes',
      ],
    },
    {
      texto:
        '¿Tienes dificultad para planificar actividades o seguir instrucciones paso a paso?',
      subtexto:
        'Como cocinar una receta nueva, armar un mueble o seguir indicaciones.',
      tipo: 'iconos',
      opciones: [
        {
          texto: 'No, planifico y sigo instrucciones sin problema',
          puntaje: 0,
          icono: '/images/alzheimer-p2-icono1.png',
        },
        {
          texto: 'A veces necesito releer las instrucciones',
          puntaje: 1,
          icono: '/images/alzheimer-p2-icono2.png',
        },
        {
          texto: 'Con frecuencia me pierdo en los pasos',
          puntaje: 2,
          icono: '/images/alzheimer-p2-icono3.png',
        },
        {
          texto: 'Es muy difícil, evito tareas con planificación',
          puntaje: 3,
          icono: '/images/alzheimer-p2-icono4.png',
        },
      ],
    },
    {
      texto: '¿Algún familiar directo tuvo Alzheimer o demencia?',
      subtexto:
        'El factor genético aumenta el riesgo pero no lo determina.',
      tipo: 'personaje',
      animacion: 'olvido',
      imagen: '/images/alzheimer-avatar.png',
      opciones: [
        { texto: 'No, sin antecedentes familiares', puntaje: 0 },
        { texto: 'Sí, tengo antecedentes directos', puntaje: 2 },
      ],
      sintomasList: [
        'Padre o madre con diagnóstico de Alzheimer',
        'Abuelos con demencia diagnosticada',
        'Hermanos con deterioro cognitivo temprano',
        'Historia familiar de pérdida de memoria progresiva',
      ],
    },
    {
      texto:
        '¿Te desorientas en lugares que conoces o encuentras tus objetos en lugares extraños?',
      subtexto:
        'Como confundirte en una ruta habitual o encontrar las llaves en el refrigerador.',
      tipo: 'imagen',
      imagen: '/images/alzheimer-p4.png',
      opciones: [
        { texto: 'No, me oriento bien y ubico mis cosas', puntaje: 0 },
        { texto: 'Sí, me pasa con frecuencia', puntaje: 2 },
      ],
    },
    {
      texto:
        '¿Has notado cambios en tu personalidad o comportamiento que otros han comentado?',
      subtexto:
        'Como volverse más irritable, retraído o ansioso sin razón clara.',
      tipo: 'personaje',
      animacion: 'olvido',
      imagen: '/images/alzheimer-p5.png',
      opciones: [
        { texto: 'No, soy igual que siempre', puntaje: 0 },
        { texto: 'Sí, han notado cambios en mí', puntaje: 2 },
      ],
      sintomasList: [
        'Te has vuelto más irritable o impaciente sin razón',
        'Evitas actividades sociales que antes disfrutabas',
        'Cambios de humor bruscos sin causa aparente',
        'Familiares han comentado que "no eres el mismo"',
      ],
    },
    {
      texto:
        '¿Tienes presión arterial alta, diabetes o colesterol sin control adecuado?',
      subtexto:
        'Estas condiciones son factores de riesgo modificables para el Alzheimer.',
      opciones: [
        { texto: 'Ninguna o todas bien controladas', puntaje: 0 },
        { texto: 'Una de ellas con control parcial', puntaje: 1 },
        { texto: 'Una de ellas sin control', puntaje: 2 },
        { texto: 'Dos o más sin control adecuado', puntaje: 3 },
      ],
    },
    {
      texto:
        '¿Cuántas veces por semana realizas actividad física de al menos 30 minutos?',
      subtexto:
        'El ejercicio es el factor protector más potente contra el deterioro cognitivo.',
      tipo: 'iconos',
      opciones: [
        {
          texto: '4 o más veces por semana',
          puntaje: 0,
          icono: '/images/alzheimer-p7-icono1.png',
        },
        {
          texto: '2 a 3 veces por semana',
          puntaje: 1,
          icono: '/images/alzheimer-p7-icono2.png',
        },
        {
          texto: '1 vez o menos por semana',
          puntaje: 2,
          icono: '/images/alzheimer-p7-icono3.png',
        },
        {
          texto: 'Casi nunca hago ejercicio',
          puntaje: 3,
          icono: '/images/alzheimer-p7-icono4.png',
        },
      ],
    },
    {
      texto: '¿Cómo describes la calidad de tu sueño habitualmente?',
      subtexto:
        'El sueño profundo elimina las proteínas relacionadas con el Alzheimer.',
      tipo: 'personaje',
      animacion: 'sueno',
      opciones: [
        { texto: 'Duermo bien y me despierto descansado', puntaje: 0 },
        {
          texto: 'Duermo mal o menos de 6 horas regularmente',
          puntaje: 2,
        },
      ],
      sintomasList: [
        'El sueño profundo elimina proteínas beta-amiloide del cerebro',
        'Dormir menos de 6 horas duplica el riesgo de deterioro cognitivo',
        'La apnea del sueño no tratada aumenta el riesgo de Alzheimer',
        'Rutinas de sueño fijas mejoran la calidad cognitiva',
      ],
    },
    {
      texto: '¿Tienes 55 años o más?',
      subtexto:
        'La edad es el principal factor de riesgo no modificable del Alzheimer.',
      opciones: [
        { texto: 'Tengo menos de 55 años', puntaje: 0 },
        { texto: 'Tengo entre 55 y 65 años', puntaje: 1 },
        { texto: 'Tengo más de 65 años', puntaje: 2 },
      ],
    },
    {
      texto:
        '¿Sientes que tu memoria a largo plazo ha disminuido en los últimos años?',
      subtexto: 'Compara tu memoria actual con la de hace 2 a 3 años.',
      tipo: 'personaje',
      animacion: 'olvido',
      imagen: '/images/alzheimer-p10.png',
      opciones: [
        { texto: 'No, mi memoria es igual o mejor', puntaje: 0 },
        { texto: 'Sí, noto una disminución clara', puntaje: 2 },
      ],
      sintomasList: [
        'Olvidas eventos importantes del pasado reciente',
        'Tienes dificultad para recordar nombres de personas cercanas',
        'Pierdes el hilo de historias que antes recordabas bien',
        'Familiares te recuerdan cosas que ya no recuerdas haber vivido',
      ],
    },
  ],
}
