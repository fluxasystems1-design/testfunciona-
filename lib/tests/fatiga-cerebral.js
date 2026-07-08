export const testData = {
  id: 'fatiga-cerebral',
  titulo: 'Test de fatiga cerebral',
  iconoMarca: 'FC',
  simboloCover: 'FC',
  subtitulo:
    'Cuestionario educativo sobre concentración, energía mental y hábitos. Orientativo: no sustituye valoración médica ni pruebas de laboratorio.',
  colorPrimario: '#1A3A5C',
  colorSecundario: '#2E6DA4',
  colorResultadoFondo: '#E8F4FF',
  whatsapp: '573005480545',
  mensajeWa: () => 'Hola Dr. Bello, estoy interesado en el omega 3.',
  suplementoDestacado: {
    nombre: 'Omega 3 1000mg',
    slug: 'omega-3-1000mg',
    url: 'https://funciona-2.myshopify.com/products/omega-3-1000mg',
    descripcion:
      'Ácidos grasos EPA y DHA de calidad para apoyar la función cognitiva, la concentración y la salud cerebral.',
    nota: 'Dosis y duración según evaluación del Dr. Bello.',
    ctaLabel: 'Ver producto en FuncionA+',
    imagen: '/images/productos/omega-3-1000mg.jpeg',
  },
  duracionEtiqueta: '10 preguntas · lectura rápida',
  videos: [
    {
      title:
        'Tu clase gratuita: Por qué tu cerebro no rinde y qué necesita para funcionar bien',
      url: 'https://youtu.be/ljHxL9giSQA',
      principal: true,
    },
    {
      title: 'Consume más omega 3',
      url: 'https://www.youtube.com/shorts/nBH7bA_0CVo',
    },
  ],
  coverTheme: 'neon-dark',
  coverAcento: '#5B9FD4',
  coverFondo: '#050F1E',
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
    '¿Tu cerebro no rinde, fatiga mental o niebla sin explicación?',
  coverSubtitulo:
    'Evalúa foco, claridad mental y hábitos que influyen en tu rendimiento cognitivo.',
  coverSubtituloHighlights: ['foco', 'claridad mental'],
  coverFirma:
    'Un test diseñado por el Dr. Bello para ayudarte a entender y mejorar tu bienestar cognitivo.',
  coverLogo: '/images/logo.png',
  coverLogoAlt: 'FuncionA+',
  coverImagen: '/images/fatiga-cover.png',
  coverVideo:
    'https://res.cloudinary.com/dtqn1cqpj/video/upload/v1780883634/VID-20260605-WA0013_anxzhr.mp4',
  coverLegal:
    'Herramienta educativa. No reemplaza diagnóstico profesional. Tus datos se usan solo para coordinar seguimiento con el Dr. Bello al indicar tu correo electrónico.',
  coverImagenCss:
    'linear-gradient(135deg, rgba(26,58,92,0.94), rgba(46,109,164,0.58)), radial-gradient(circle at 25% 80%, rgba(255,255,255,0.22), transparent 50%)',
  coverFotoAlt:
    'Persona con gesto de sobrecarga, manos junto al rostro frente al ordenador durante el trabajo.',
  coverFoto:
    'https://images.unsplash.com/photo-1758874383583-59c39da93e40?auto=format&fit=crop&w=1600&q=85',
  categorias: [
    {
      rango: [0, 8],
      min: 0,
      max: 8,
      nivel: 'Función cognitiva equilibrada',
      etiqueta: 'Función cognitiva equilibrada',
      tituloCorto: 'Sin señales claras',
      textoPrincipal:
        'Tus respuestas no muestran un patrón claro de fatiga cerebral. Tu función cognitiva parece estar bien.',
      recomendacion:
        'Mantener el cerebro activo y bien nutrido es clave para el largo plazo.',
      avisoLimitaciones:
        'Este test es orientativo; no descarta trastornos del sueño, anemia, tiroides ni condiciones psiquiátricas.',
      pasosSiguientes: [
        'Mantén hidratación: mínimo 8 vasos de agua al día.',
        'El omega-3 apoya la función cognitiva — consúltale al Dr. Bello.',
        'El ejercicio regular mejora el flujo sanguíneo cerebral.',
        'Duerme entre 7 y 9 horas para consolidar la memoria.',
      ],
      ctaTexto: '¿Quieres optimizar tu rendimiento mental?',
      ctaSubtexto:
        'El Dr. Bello puede orientarte sobre nutrición cerebral y suplementación preventiva.',
      recomendacionDoctor:
        'Tu función cognitiva parece estar en buen camino. Para mantenerla a largo plazo, suelo recomendar omega 3 de calidad: los ácidos grasos EPA y DHA apoyan la membrana neuronal y la claridad mental. Es una inversión preventiva que muchos de mis pacientes incorporan con buenos resultados.',
      color: '#16a34a',
    },
    {
      rango: [9, 16],
      min: 9,
      max: 16,
      nivel: 'Señales de fatiga moderada',
      etiqueta: 'Señales de fatiga moderada',
      tituloCorto: 'Fatiga cerebral leve',
      textoPrincipal:
        'Presentas varias señales de fatiga cognitiva que merecen atención.',
      recomendacion:
        'El brain fog tiene causas tratables: déficit nutricional, sueño deficiente o estrés crónico.',
      avisoLimitaciones:
        'Ante vértigo intenso, visión doble nueva o debilidad focal, busca valoración presencial urgente.',
      pasosSiguientes: [
        'Consulta con el Dr. Bello para descartar causas tratables.',
        'El complejo B y el omega-3 tienen mayor evidencia para función cognitiva.',
        'Reduce azúcar y ultraprocesados.',
        'Establece rutinas de sueño fijas incluso fines de semana.',
      ],
      ctaTexto: 'El Dr. Bello puede identificar la causa raíz',
      ctaSubtexto:
        'Una analítica básica puede revelar deficiencias tratables que explican tu fatiga mental.',
      recomendacionDoctor:
        'Hay señales de fatiga cerebral que encajan con un cerebro que necesita más soporte nutricional. El omega 3 1000 mg es lo que más prescribo en estos casos por su papel en la inflamación y la función cognitiva. No reemplaza descanso ni hábitos, pero puede marcar la diferencia.',
      color: '#d97706',
    },
    {
      rango: [17, 24],
      min: 17,
      max: 24,
      nivel: 'Fatiga cerebral significativa',
      etiqueta: 'Fatiga cerebral significativa',
      tituloCorto: 'Señales importantes',
      textoPrincipal:
        'Tus respuestas indican una fatiga cognitiva importante que afecta tu calidad de vida.',
      recomendacion:
        'Este nivel de deterioro cognitivo tiene solución con el tratamiento adecuado.',
      avisoLimitaciones:
        'Puntuación alta no implica urgencia salvo síntomas neurológicos agudos; acude a urgencias si aplica.',
      pasosSiguientes: [
        'Agenda una consulta con el Dr. Bello lo antes posible.',
        'Solicita analítica: B12, hierro, tiroides, vitamina D.',
        'No inicies suplementación múltiple sin supervisión.',
        'Si presentas pérdida de memoria severa consulta urgente.',
      ],
      ctaTexto: 'Habla con el Dr. Bello hoy',
      ctaSubtexto:
        'La fatiga cerebral significativa tiene causas identificables y tratamiento efectivo.',
      recomendacionDoctor:
        'Tu puntuación indica una fatiga mental que está afectando tu calidad de vida. En mi práctica, el omega 3 1000 mg forma parte del protocolo base cuando hay niebla mental persistente. Agenda una consulta conmigo, pero puedes empezar a conocer el producto que utilizo en FuncionA+.',
      color: '#dc2626',
    },
  ],
  preguntaIntro: {
    texto: 'Para ordenar mejor la lectura, ¿en qué grupo etario encajas mejor hoy?',
    opciones: ['18–30 años', '31–45 años', '46–60 años', '60+ años'],
  },
  preguntas: [
    {
      texto: '¿Con qué frecuencia olvidas cosas que acabas de hacer o que alguien acaba de decirte?',
      subtexto: 'No incluyas olvidos normales de distracción puntual.',
      tipo: 'iconos',
      opciones: [
        {
          texto: 'Casi nunca, mi memoria reciente es buena',
          puntaje: 0,
          icono: '/images/fatiga-p1-icono1.png',
        },
        {
          texto: '1 a 3 veces al mes, olvidos leves',
          puntaje: 1,
          icono: '/images/fatiga-p1-icono2.png',
        },
        {
          texto: 'Varias veces a la semana, me preocupa',
          puntaje: 2,
          icono: '/images/fatiga-p1-icono3.png',
        },
        {
          texto: 'Casi todos los días, afecta mi rutina',
          puntaje: 3,
          icono: '/images/fatiga-p1-icono4.png',
        },
      ],
    },
    {
      texto:
        '¿Cuánto tiempo puedes concentrarte en una sola tarea sin distraerte?',
      subtexto:
        'Evalúa tu concentración en condiciones normales, sin multitarea forzada.',
      opciones: [
        { texto: 'Más de 45 minutos sin problema', puntaje: 0 },
        { texto: '20 a 45 minutos con esfuerzo leve', puntaje: 1 },
        { texto: 'Menos de 20 minutos, me disperso fácil', puntaje: 2 },
        {
          texto: 'Menos de 10 minutos, no puedo mantener el hilo',
          puntaje: 3,
        },
      ],
    },
    {
      texto: '¿Con cuál de estos estados se identifica tu mente durante el día?',
      subtexto: 'Evalúa tu estado mental habitual, no en un día puntual.',
      tipo: 'imagen',
      animacion: 'mente',
      opciones: [
        { texto: 'Mente clara y activa', puntaje: 0 },
        { texto: 'Mente nublada y lenta', puntaje: 2 },
      ],
    },
    {
      texto: '¿Te cuesta encontrar las palabras correctas al hablar o escribir?',
      subtexto:
        'Sensación de tener la palabra en la punta de la lengua con frecuencia.',
      tipo: 'personaje',
      animacion: 'palabras',
      opciones: [
        { texto: 'No, me expreso con fluidez', puntaje: 0 },
        { texto: 'Sí, me pasa con frecuencia', puntaje: 2 },
      ],
      sintomasList: [
        'Sensación de tener la palabra en la punta de la lengua',
        'Pausas frecuentes buscando cómo expresarte',
        'Dificultad para construir frases complejas',
        'Frustración al comunicarte con otros',
      ],
    },
    {
      texto: '¿Te despiertas cansado aunque hayas dormido 7 u 8 horas?',
      subtexto:
        'Sensación de no haber descansado a pesar de cumplir las horas.',
      tipo: 'personaje',
      animacion: 'sueno',
      imagen: '/images/fatiga-p5.png',
      opciones: [
        { texto: 'No, me despierto descansado', puntaje: 0 },
        { texto: 'Sí, casi siempre amanezco agotado', puntaje: 2 },
      ],
      sintomasList: [
        'Te levantas sin energía aunque dormiste suficiente',
        'Necesitas café inmediato para funcionar',
        'Sensación de haber dormido mal sin razón clara',
        'El cansancio no mejora con más horas de sueño',
      ],
    },
    {
      texto:
        '¿Cuánto tiempo te toman tareas que antes hacías rápido?',
      subtexto:
        'Compara tu velocidad mental actual con la de hace 1 a 2 años.',
      opciones: [
        { texto: 'El mismo tiempo, no noto diferencia', puntaje: 0 },
        { texto: 'Un poco más, pero no me preocupa', puntaje: 1 },
        { texto: 'Notablemente más lento, me frustro', puntaje: 2 },
        {
          texto: 'Mucho más lento, afecta mi productividad',
          puntaje: 3,
        },
      ],
    },
    {
      texto: '¿Tienes cambios de humor o irritabilidad sin causa clara?',
      subtexto:
        'Altibajos emocionales no relacionados con eventos externos claros.',
      tipo: 'personaje',
      animacion: 'fatiga',
      imagen: '/images/fatiga-p7.png',
      opciones: [
        { texto: 'No, soy emocionalmente estable', puntaje: 0 },
        { texto: 'Sí, me pasa seguido', puntaje: 2 },
      ],
      sintomasList: [
        'Te irritas fácilmente sin razón aparente',
        'Cambios de humor bruscos durante el día',
        'Sensación de tensión emocional constante',
        'Reacciones desproporcionadas ante situaciones pequeñas',
      ],
    },
    {
      texto:
        '¿Te piden que repitas lo que dijiste o que prestes más atención?',
      subtexto:
        'Dificultad para mantener el contexto o recordar lo que pasó antes.',
      tipo: 'personaje',
      animacion: 'palabras',
      imagen: '/images/fatiga-p8.png',
      opciones: [
        { texto: 'No, sigo conversaciones sin problema', puntaje: 0 },
        { texto: 'Sí, me cuesta seguir el hilo', puntaje: 2 },
      ],
      sintomasList: [
        'Pierdes el hilo en conversaciones largas',
        'Necesitas que te repitan información frecuentemente',
        'Te distraes y pierdes el contexto fácilmente',
        'Te cuesta seguir películas o series complejas',
      ],
    },
    {
      texto:
        '¿Cómo describes tu rendimiento mental comparado con hace 1 o 2 años?',
      subtexto:
        'Evalúa capacidad de aprendizaje, resolución de problemas y memoria.',
      tipo: 'iconos',
      opciones: [
        {
          texto: 'Igual o mejor, no noto diferencia',
          puntaje: 0,
          icono: '/images/fatiga-p9-icono1.png',
        },
        {
          texto: 'Ligeramente peor, pero tolerable',
          puntaje: 1,
          icono: '/images/fatiga-p9-icono2.png',
        },
        {
          texto: 'Notablemente peor, me preocupa',
          puntaje: 2,
          icono: '/images/fatiga-p9-icono3.png',
        },
        {
          texto: 'Mucho peor, afecta mi vida diaria',
          puntaje: 3,
          icono: '/images/fatiga-p9-icono4.png',
        },
      ],
    },
    {
      texto: '¿Cómo describes tu alimentación e hidratación diaria?',
      subtexto:
        'El cerebro necesita agua, grasas buenas y micronutrientes para funcionar bien.',
      tipo: 'personaje',
      animacion: 'fatiga',
      imagen: '/images/fatiga-p10.png',
      opciones: [
        { texto: 'Buena, como variado y bebo suficiente agua', puntaje: 0 },
        { texto: 'Deficiente, como mal y tomo poco líquido', puntaje: 2 },
      ],
      sintomasList: [
        'Consumes poco omega-3 como pescado, nueces o aguacate',
        'Bebes menos de 8 vasos de agua al día',
        'Tu dieta es alta en azúcar y ultraprocesados',
        'Saltas comidas frecuentemente',
      ],
    },
  ],
}
