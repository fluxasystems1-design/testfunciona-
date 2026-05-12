export const testData = {
  id: 'migrana',
  tieneMapa: true,
  titulo: 'Test de migraña',
  iconoMarca: '⚡',
  simboloCover: '⚡',
  subtitulo:
    'Cuestionario educativo sobre tipo de dolor, síntomas asociados e impacto. No sustituye diagnóstico neurológico ni plan terapéutico.',
  colorPrimario: '#6B1A2E',
  colorSecundario: '#C0394F',
  colorResultadoFondo: '#FFF0F3',
  whatsapp: '573000000000',
  mensajeWa: (categoria, puntaje) => {
    if (
      categoria &&
      typeof categoria === 'object' &&
      typeof puntaje === 'number' &&
      Number.isFinite(puntaje)
    ) {
      return `Hola Dr. Bello, realicé el test de migraña y obtuve ${puntaje} puntos — nivel: ${categoria.nivel}. Me gustaría recibir orientación personalizada.`
    }
    const s = String(categoria ?? '')
    const sep = 'puntos —'
    const j = s.indexOf(sep)
    if (j >= 0) {
      const nivel = s.slice(j + sep.length).trim().replace(/\.$/, '')
      const head = s.slice(0, j).trim()
      const m = head.match(/(\d+)\s*$/)
      const pts = m ? m[1] : String(puntaje ?? '')
      return `Hola Dr. Bello, realicé el test de migraña y obtuve ${pts} puntos — nivel: ${nivel}. Me gustaría recibir orientación personalizada.`
    }
    const m2 = s.match(/(\d+)\s*puntos/)
    if (m2) {
      return `Hola Dr. Bello, realicé el test de migraña y obtuve ${m2[1]} puntos. Me gustaría recibir orientación personalizada.`
    }
    return `Hola Dr. Bello, realicé el test de migraña. Me gustaría recibir orientación personalizada.`
  },
  duracionEtiqueta: '10 preguntas · lectura rápida',
  coverSolidCta: true,
  coverRainbowCta: true,
  coverLogo: '/images/logo.png',
  coverLogoAlt: 'funciona+',
  coverTitulo:
    'Descubre si lo que sientes es migraña y qué tan severa es',
  coverSubtitulo:
    'Revisa frecuencia, calidad del dolor, síntomas asociados y cómo afecta tu día a día.',
  coverImagen: '/images/dolordecabeza.png',
  coverLegal:
    'Herramienta educativa. No reemplaza diagnóstico neurológico. Consulta al Dr. Bello.',
  coverImagenCss:
    'linear-gradient(135deg, rgba(107,26,46,0.9), rgba(192,57,79,0.45)), radial-gradient(circle at 40% 20%, rgba(255,255,255,0.25), transparent 45%)',
  coverFotoAlt:
    'Ambiente contenido en luz: persona con molestia y manos cerca del rostro, típico ante cefalea o migraña.',
  coverFoto:
    'https://images.unsplash.com/photo-1583782037617-2cd6aa8658f4?auto=format&fit=crop&w=1600&q=85',
  categorias: [
    {
      rango: [0, 8],
      min: 0,
      max: 8,
      nivel: 'Perfil bajo de migraña',
      etiqueta: 'Perfil bajo de migraña',
      tituloCorto: 'Sin perfil claro',
      textoPrincipal:
        'Tus síntomas no encajan claramente con el perfil de migraña. Pueden ser cefaleas tensionales.',
      recomendacion:
        'Las cefaleas tensionales responden bien a manejo del estrés, hidratación y postura.',
      avisoLimitaciones:
        'Dolor súbito máximo intenso, fiebre o rigidez de nuca pueden ser urgencia; acude a servicio de emergencias.',
      pasosSiguientes: [
        'Revisa tu postura y tiempo frente a pantallas.',
        'Hidratación adecuada: mínimo 8 vasos al día.',
        'El magnesio puede reducir la frecuencia de cefaleas — consulta al Dr. Bello.',
        'Si los episodios aumentan, agenda una evaluación.',
      ],
      ctaTexto: '¿Quieres entender mejor tus dolores de cabeza?',
      ctaSubtexto:
        'El Dr. Bello puede diferenciar entre tipos de cefalea y darte un plan de manejo efectivo.',
      color: '#16a34a',
    },
    {
      rango: [9, 16],
      min: 9,
      max: 16,
      nivel: 'Perfil moderado de migraña',
      etiqueta: 'Perfil moderado de migraña',
      tituloCorto: 'Evaluación recomendada',
      textoPrincipal:
        'Presentas características compatibles con migraña. Con tratamiento adecuado puedes reducir su frecuencia significativamente.',
      recomendacion:
        'Existen tratamientos preventivos muy eficaces para la migraña. No tienes que vivir con este dolor.',
      avisoLimitaciones:
        'El uso crónico de analgésicos puede generar cefalea por rebote; valóralo con un profesional.',
      pasosSiguientes: [
        'Agenda una consulta con el Dr. Bello para diagnóstico preciso.',
        'El magnesio 400mg/día tiene evidencia como preventivo de migraña.',
        'Lleva un diario de episodios: hora, desencadenante, duración e intensidad.',
        'Identifica y evita tus desencadenantes personales.',
      ],
      ctaTexto: 'El Dr. Bello puede reducir tu frecuencia de episodios',
      ctaSubtexto:
        'Existen tratamientos preventivos muy efectivos. Una consulta puede cambiar tu calidad de vida.',
      color: '#d97706',
    },
    {
      rango: [17, 24],
      min: 17,
      max: 24,
      nivel: 'Migraña severa o crónica probable',
      etiqueta: 'Migraña severa o crónica probable',
      tituloCorto: 'Atención prioritaria',
      textoPrincipal:
        'Tus síntomas son muy consistentes con migraña crónica o severa. Sin tratamiento tiende a empeorar.',
      recomendacion:
        'La migraña crónica es tratable. No es normal vivir con este nivel de dolor.',
      avisoLimitaciones:
        'Déficit neurológico agudo, alteración del lenguaje o trauma reciente requieren urgencias.',
      pasosSiguientes: [
        'Agenda una consulta urgente con el Dr. Bello.',
        'Existen tratamientos preventivos y de ataque muy efectivos disponibles.',
        'El uso excesivo de analgésicos puede empeorar la migraña — evalúa con el Dr. Bello.',
        'Considera llevar un diario digital de migraña para la consulta.',
      ],
      ctaTexto: 'Habla con el Dr. Bello hoy',
      ctaSubtexto:
        'La migraña crónica tiene tratamiento efectivo. El Dr. Bello puede diseñar un protocolo personalizado.',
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
        '¿Con qué frecuencia tienes dolores de cabeza intensos que duran más de 4 horas?',
      subtexto:
        'No incluyas dolores leves de tensión o por pantallas.',
      opciones: [
        { texto: 'Casi nunca o nunca', puntaje: 0 },
        { texto: '1 a 2 veces al mes', puntaje: 1 },
        { texto: '1 a 2 veces por semana', puntaje: 2 },
        { texto: '3 o más veces por semana', puntaje: 3 },
      ],
    },
    {
      texto: '¿Cómo describes el tipo de dolor durante tus episodios?',
      subtexto: 'El dolor pulsátil en un solo lado es característico de la migraña.',
      tipo: 'iconos',
      opciones: [
        {
          texto: 'Presión leve en toda la cabeza',
          puntaje: 0,
          icono: '/images/migrana-p2-icono1.png',
        },
        {
          texto: 'Presión fuerte en toda la cabeza',
          puntaje: 1,
          icono: '/images/migrana-p2-icono2.png',
        },
        {
          texto: 'Pulsátil en un lado de la cabeza',
          puntaje: 2,
          icono: '/images/migrana-p2-icono3.png',
        },
        {
          texto: 'Pulsátil intenso con náuseas o vómito',
          puntaje: 3,
          icono: '/images/migrana-p2-icono4.png',
        },
      ],
    },
    {
      texto:
        '¿Sientes náuseas o vómitos durante tus episodios de dolor de cabeza?',
      subtexto:
        'La náusea es uno de los síntomas más característicos de la migraña.',
      tipo: 'personaje',
      animacion: 'fatiga',
      imagen: '/images/migrana-p3.png',
      opciones: [
        { texto: 'No, nunca tengo náuseas', puntaje: 0 },
        { texto: 'Sí, tengo náuseas o vómitos', puntaje: 2 },
      ],
      sintomasList: [
        'Náuseas que aparecen junto con el dolor',
        'Vómitos que alivian temporalmente el dolor',
        'Intolerancia a olores fuertes durante el episodio',
        'Pérdida de apetito durante el ataque',
      ],
    },
    {
      texto:
        '¿Necesitas oscuridad y silencio durante tus episodios de migraña?',
      subtexto:
        'La fotofobia y fonofobia son síntomas diagnósticos de migraña.',
      tipo: 'imagen',
      imagen: '/images/migrana-p4.png',
      opciones: [
        {
          texto: 'No, la luz y el ruido no me molestan mucho',
          puntaje: 0,
        },
        {
          texto: 'Sí, necesito oscuridad y silencio total',
          puntaje: 2,
        },
      ],
    },
    {
      texto:
        '¿El dolor empeora con actividad física leve como caminar o subir escaleras?',
      subtexto:
        'El empeoramiento con movimiento es un criterio diagnóstico de migraña.',
      tipo: 'iconos',
      opciones: [
        {
          texto: 'No, el movimiento no afecta el dolor',
          puntaje: 0,
          icono: '/images/migrana-p5-icono1.png',
        },
        {
          texto: 'A veces empeora un poco',
          puntaje: 1,
          icono: '/images/migrana-p5-icono2.png',
        },
        {
          texto: 'Frecuentemente empeora con movimiento',
          puntaje: 2,
          icono: '/images/migrana-p5-icono3.png',
        },
        {
          texto: 'Siempre empeora, evito cualquier movimiento',
          puntaje: 3,
          icono: '/images/migrana-p5-icono4.png',
        },
      ],
    },
    {
      texto:
        '¿Ves luces, líneas brillantes o manchas visuales antes o durante el dolor?',
      subtexto:
        'Esto se llama aura y es un síntoma específico de la migraña con aura.',
      tipo: 'personaje',
      animacion: 'aura',
      imagen: '/images/migrana-p6.png',
      opciones: [
        { texto: 'No, nunca he tenido eso', puntaje: 0 },
        { texto: 'Sí, tengo alteraciones visuales', puntaje: 2 },
      ],
      sintomasList: [
        'Destellos o luces parpadeantes antes del dolor',
        'Líneas en zigzag en el campo visual',
        'Manchas ciegas o visión borrosa temporal',
        'Hormigueo en cara o manos antes del dolor',
      ],
    },
    {
      texto: '¿Identificas desencadenantes claros de tus episodios?',
      subtexto:
        'El estrés, cambios de sueño, saltarse comidas y cambios hormonales son los más comunes.',
      tipo: 'iconos',
      opciones: [
        {
          texto: 'No identifico desencadenantes claros',
          puntaje: 0,
          icono: '/images/migrana-p7-icono1.png',
        },
        {
          texto: 'Identifico 1 desencadenante ocasional',
          puntaje: 1,
          icono: '/images/migrana-p7-icono2.png',
        },
        {
          texto: 'Tengo 2 a 3 desencadenantes frecuentes',
          puntaje: 2,
          icono: '/images/migrana-p7-icono3.png',
        },
        {
          texto: 'Múltiples desencadenantes, difícil de controlar',
          puntaje: 3,
          icono: '/images/migrana-p7-icono4.png',
        },
      ],
    },
    {
      texto:
        '¿Los episodios de migraña te impiden trabajar o hacer tus actividades normales?',
      subtexto: 'Evalúa el impacto funcional real de los episodios.',
      tipo: 'personaje',
      animacion: 'fatiga',
      imagen: '/images/migrana-p8.png',
      opciones: [
        { texto: 'No, puedo continuar normalmente', puntaje: 0 },
        { texto: 'Sí, debo parar todo durante el episodio', puntaje: 2 },
      ],
      sintomasList: [
        'Incapacidad para concentrarte durante el ataque',
        'Debes acostarte y apagar las luces',
        'Pierdes días completos de trabajo o estudio',
        'El dolor dura más de 4 horas sin alivio',
      ],
    },
    {
      texto: '¿Algún familiar directo sufre o sufrió de migraña?',
      subtexto:
        'La migraña tiene un componente genético importante, hasta 70% de heredabilidad.',
      tipo: 'personaje',
      animacion: 'fatiga',
      imagen: '/images/migrana-p9.png',
      opciones: [
        { texto: 'No, sin antecedentes familiares', puntaje: 0 },
        { texto: 'Sí, tengo familiares con migraña', puntaje: 2 },
      ],
      sintomasList: [
        'Madre o padre con diagnóstico de migraña',
        'Hermanos con episodios frecuentes de cefalea intensa',
        'Historia familiar de migraña con aura',
        'Migraña documentada en más de un familiar directo',
      ],
    },
    {
      texto:
        '¿Has tenido más de 4 episodios de dolor intenso en el último mes?',
      subtexto:
        'La frecuencia define si es migraña episódica o crónica.',
      tipo: 'personaje',
      animacion: 'calendario',
      opciones: [
        { texto: 'No, menos de 2 episodios al mes', puntaje: 0 },
        { texto: 'Sí, más de 4 episodios al mes', puntaje: 2 },
      ],
      sintomasList: [
        'Episodios que duran entre 4 y 72 horas',
        'Dolor que interfiere con tu vida diaria',
        'Más de 8 episodios al mes indica migraña crónica',
        'Los episodios han aumentado en frecuencia con el tiempo',
      ],
    },
  ],
}
