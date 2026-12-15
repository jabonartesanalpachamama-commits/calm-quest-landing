/** Datos editables del Curso de Iniciación al Yoga: precios, fechas, horario y preguntas frecuentes. */

export const TOTAL_MODULOS = 6;
export const PRECIO_MODULO = 220;
export const PRECIO_ANUAL = 990;
/** Lo que costarían los módulos pagados uno a uno; de aquí salen el precio tachado y el ahorro. */
export const PRECIO_SIN_DESCUENTO = PRECIO_MODULO * TOTAL_MODULOS;
export const AHORRO = PRECIO_SIN_DESCUENTO - PRECIO_ANUAL;
export const AHORRO_PORCENTAJE = Math.round((AHORRO / PRECIO_SIN_DESCUENTO) * 100);

/** 1320 -> "1.320" (igual en cualquier navegador). */
export const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const HORARIO_MODULOS =
  "Viernes de 4:00 a 8:00 p. m. · Sábado y domingo de 9:00 a. m. a 1:00 p. m. (hora de Colombia)";

/** Fechas del módulo 6. Mientras sea null se muestra «Enero de 2028 · fechas por confirmar». */
export const MODULO6_FECHAS: string | null = null;
export const MODULO6_PENDIENTE = "Enero de 2028 · fechas por confirmar";

export const MODULOS: { num: string; title: string; desc: string; fechas: string }[] = [
  { num: "01", title: "Fundamentos y despertar de la conciencia", desc: "Qué es el Kundalini Yoga y por qué lo practican hoy tantas personas.", fechas: "19, 20 y 21 de febrero de 2027" },
  { num: "02", title: "Las herramientas del Kundalini Yoga", desc: "Los ejercicios, las respiraciones y las meditaciones del Kundalini Yoga, y cómo se hacen.", fechas: "23, 24 y 25 de abril de 2027" },
  { num: "03", title: "Anatomía yóguica y desarrollo humano", desc: "Cómo describe el yoga el cuerpo humano: la anatomía yóguica.", fechas: "25, 26 y 27 de junio de 2027" },
  { num: "04", title: "La mente, las emociones y la transformación interna", desc: "Qué le pasa a la mente y a las emociones cuando practicas, y cómo trabajar con ellas.", fechas: "20, 21 y 22 de agosto de 2027" },
  { num: "05", title: "Relaciones, propósito y estilo de vida consciente", desc: "Cómo aplicar el yoga en tus relaciones, en tus decisiones y en tu rutina diaria.", fechas: "22, 23 y 24 de octubre de 2027" },
  { num: "06", title: "Integración, liderazgo interior y camino espiritual", desc: "Repasamos los módulos anteriores y armamos una rutina para ti que puedas seguir en casa.", fechas: MODULO6_FECHAS ?? MODULO6_PENDIENTE },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "¿Puedo tomar solo un módulo?", a: "Sí. Los módulos siguen una secuencia, pero puedes tomar uno solo, de forma independiente." },
  { q: "¿Y si nunca he hecho yoga?", a: "No necesitas conocimiento previo. Empezamos desde lo básico y te explico cada ejercicio antes de hacerlo." },
  { q: "¿Y si tengo una condición de salud o física?", a: "Te guío en cada postura. Si por una condición de salud o física no puedes hacer una, hacemos una variación que se ajuste a tu comodidad y a tu condición." },
  { q: "¿El yoga son solo posturas?", a: "No. Además de las posturas, te enseño a integrar el yoga a tu vida diaria." },
  { q: "¿Cómo es la comunidad?", a: "Practicas en un grupo que te acompaña durante todo el curso. Esa compañía se vuelve terapéutica." },
  { q: "¿Cuándo son los encuentros?", a: "Cada módulo es un fin de semana: viernes de 4:00 a 8:00 p. m., y sábado y domingo de 9:00 a. m. a 1:00 p. m., hora de Colombia." },
  { q: "¿Y si no puedo asistir a un encuentro?", a: "Todos los encuentros se graban y te envío la grabación por correo." },
  { q: "¿Cómo pago desde mi país?", a: "El botón de pago convierte automáticamente el valor a tu moneda local." },
  { q: "¿Me devuelven el dinero si no puedo seguir?", a: "Una vez adquirido el programa no hay devoluciones. Si por fuerza mayor demostrable no puedes participar, tu lugar puede pasar a otra persona o aplazarse, con aprobación del equipo. Está en los términos y condiciones." },
];
