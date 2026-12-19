/** Contenido del portafolio en español e inglés (sale del CV y de los repositorios de GitHub). */

export type Lengua = 'es' | 'en';

export const PERFIL = {
  nombre: 'Manuel Alexandro',
  apellidos: 'Legra Crespo',
  email: 'manualexandro09@gmail.com',
  whatsapp: '+53 5953 7618',
  whatsappNumero: '5359537618',
  github: 'https://github.com/alexandrolc-dev',
  cv: '/cv-manuel-legra.pdf',
  web: 'https://manuel-alexandro.vercel.app',
};

export const wa = (texto: string) => `https://wa.me/${PERFIL.whatsappNumero}?text=${encodeURIComponent(texto)}`;

export interface Imagen {
  src: string;
  alt: string;
  /** Captura de móvil (vertical). */
  movil?: boolean;
}

export interface Destacado {
  id: string;
  anio: string;
  categoria: string;
  nombre: string;
  cliente: string;
  resumen: string;
  puntos: string[];
  reto: string;
  resultados: string[];
  stack: string[];
  demo?: string;
  img: string;
  imgMovil: string;
  alt: string;
  galeria: Imagen[];
}

export interface Proyecto {
  anio: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  puntos: string[];
  stack: string[];
  repo: { nombre: string; url: string };
  url: string;
  img: string;
  imgExtra: string;
  /** true: la imagen extra es de móvil (marco de teléfono); false: otra pantalla. */
  extraMovil: boolean;
  alt: string;
}

const P = '/img/proyectos/';
const PANEL = '/img/proyectos/paneles/';

// ---------------------------------------------------------------- Español

const ES = {
  lengua: 'es' as Lengua,
  meta: {
    titulo: 'Manuel Alexandro · Desarrollador Full Stack | Webs y sistemas completos para tu negocio',
    descripcion:
      'Desarrollador full stack: webs, tiendas en línea y sistemas de gestión completos con Angular, NestJS y PostgreSQL. Proyectos reales en producción. Escríbeme por WhatsApp.',
  },
  titulo: 'Desarrollador Full Stack',
  ubicacion: 'Cuba · Trabajo remoto',
  mensajeWa: 'Hola Manuel, vi tu portafolio y me interesa una web o sistema para mi negocio.',
  nav: [
    { id: 'proyectos', texto: 'Proyectos' },
    { id: 'servicios', texto: 'Servicios' },
    { id: 'herramientas', texto: 'Herramientas' },
    { id: 'experiencia', texto: 'Experiencia' },
    { id: 'preguntas', texto: 'Preguntas' },
  ],
  ui: {
    inicio: 'Inicio',
    menu: 'Abrir menú',
    temaClaro: 'Cambiar a modo claro',
    temaOscuro: 'Cambiar a modo oscuro',
    otroIdioma: 'View in English',
    hablemos: 'Hablemos',
    escribeme: 'Escríbeme por WhatsApp',
    disponible: 'Disponible para nuevos proyectos',
    rota: [
      { a: 'Webs y sistemas', b: 'completos' },
      { a: 'Tiendas en línea', b: 'completas' },
      { a: 'Sistemas de gestión', b: 'completos' },
      { a: 'Puntos de venta', b: 'completos' },
    ],
    oroPrimero: false,
    heroFin: 'que hacen crecer tu negocio.',
    heroIntro1: 'Soy',
    heroIntro2:
      ', desarrollador full stack. Escucho lo que tu negocio necesita y lo convierto en una web o un sistema pensado para ti: elegante, rápido y fácil de usar. Te acompaño desde la primera conversación hasta que esté funcionando, y después también.',
    presupuesto: 'Pide tu presupuesto',
    verProyectos: 'Ver proyectos',
    enProduccion: 'plataformas en producción',
    proyEyebrow: 'Proyectos destacados',
    proyH2a: 'Negocios reales,',
    proyH2b: 'funcionando hoy.',
    proyTexto: 'Sistemas completos, hechos para cada cliente, publicados y en uso. Entra y pruébalos.',
    verVivo: 'Ver en vivo',
    verCaso: 'Ver caso completo',
    porDentro: 'Por dentro',
    verCapturas: 'Ver capturas',
    abrirGaleria: 'Abrir la galería de',
    masEyebrow: 'Más trabajo',
    masH2a: 'Ideas que',
    masH2b: 'cobran vida.',
    masTexto: 'Proyectos con el código abierto en GitHub: puedes ver exactamente cómo trabajo.',
    verGithub: 'Ver todo en GitHub',
    verCodigo: 'Ver código',
    servEyebrow: 'Servicios',
    servH2a: 'Lo que puedo hacer',
    servH2b: 'por tu negocio',
    servTexto: 'Te acompaño en todo el camino: desde entender lo que necesitas hasta que tu sistema funcione y crezca contigo.',
    herrEyebrow: 'Herramientas',
    herrH2a: 'Tecnología',
    herrH2b: 'de primer nivel',
    herrH2c: 'para tu proyecto.',
    herrTexto:
      'Las mismas herramientas que usan las grandes empresas tecnológicas, elegidas para que tu web sea rápida, segura y fácil de hacer crecer.',
    especialidad: 'Mi especialidad',
    especialidadTexto:
      'El trío con el que construyo casi todos mis proyectos: la pantalla, el servidor y la base de datos, todo en TypeScript. Resultado: sistemas sólidos que se mantienen fáciles de cambiar con los años.',
    trayectoria: 'Trayectoria',
    experiencia: 'Experiencia',
    sobreMi: 'Sobre mí',
    profesion: 'Ingeniero en Ciencias Informáticas',
    bio: 'Me encanta convertir la forma en que trabaja un negocio en una herramienta que le ahorra tiempo y le trae clientes. Me ocupo de todo: diseño, programación, base de datos, publicación y soporte, para que tú solo hables con una persona.',
    idiomas: ['Español nativo', 'Inglés B1+', 'Trabajo remoto'],
    descargarCv: 'Descargar CV (PDF)',
    procEyebrow: 'Cómo trabajo',
    procH2a: 'Simple, claro',
    procH2b: 'y sin sorpresas.',
    faqEyebrow: 'Preguntas frecuentes',
    faqH2a: 'Lo que suelen',
    faqH2b: 'preguntarme.',
    faqTexto: '¿Tienes otra duda? Escríbeme y te respondo personalmente.',
    contH2a: '¿Tienes una idea?',
    contH2b: 'Hagámosla realidad.',
    contTexto: 'Cuéntame qué necesitas y te respondo con una propuesta clara. La primera conversación no tiene ningún costo.',
    contDirecto: 'O escríbeme directo',
    clientesPaises: 'Clientes en cualquier país',
    // Formulario rápido
    formTitulo: 'Cuéntame tu proyecto',
    formSub: 'Rellénalo en 20 segundos y se abre WhatsApp con el mensaje listo.',
    formNombre: 'Tu nombre',
    formNombrePh: 'Ej.: María Pérez',
    formTipo: '¿Qué necesitas?',
    formTipos: ['Web profesional', 'Tienda en línea', 'Sistema de gestión', 'Otra cosa'],
    formPlazo: '¿Para cuándo?',
    formPlazos: ['Lo antes posible', 'En 1 mes', 'En 2 o 3 meses', 'Sin prisa'],
    formMensaje: 'Cuéntame un poco más (opcional)',
    formMensajePh: 'Mi negocio es… y me gustaría…',
    formEnviar: 'Enviar por WhatsApp',
    formNota: 'No se guarda nada: el mensaje se abre en tu WhatsApp para que lo revises antes de enviarlo.',
    formCerrar: 'Cerrar',
    flotante: 'Escríbeme',
    flotanteAria: 'Abrir el formulario de contacto por WhatsApp',
    msgHola: 'Hola Manuel, soy',
    msgHolaSin: 'Hola Manuel,',
    msgNecesito: 'Me interesa:',
    msgPlazo: 'Plazo:',
    // Caso
    volver: 'Todos los proyectos',
    cliente: 'Cliente',
    anio: 'Año',
    tecnologias: 'Tecnologías',
    reto: 'Lo que necesitaba',
    solucion: 'Lo que construí',
    resultado: 'Lo que gana',
    galeria: 'Galería',
    galeriaH2: 'Así se ve por dentro.',
    galeriaTexto: 'Capturas reales del sistema. Los paneles se muestran con datos de ejemplo para proteger la información del cliente.',
    ampliar: 'Ampliar',
    ctaCaso: '¿Quieres algo así para tu negocio?',
    ctaCasoTexto: 'Cuéntame tu idea y te preparo una propuesta a tu medida.',
    msgCaso: 'Hola Manuel, vi el proyecto {p} en tu portafolio y quiero algo parecido para mi negocio.',
    siguiente: 'Siguiente proyecto',
    anterior: 'Proyecto anterior',
    // Visor
    cerrar: 'Cerrar',
    sigImagen: 'Imagen siguiente',
    antImagen: 'Imagen anterior',
    de: 'de',
    derechos: 'Hecho con Angular, Tailwind y mucho café.',
  },
  cifras: [
    { valor: '5', texto: 'plataformas en producción para negocios reales' },
    { valor: '+3', texto: 'años creando aplicaciones web' },
    { valor: '130+', texto: 'pruebas automáticas en un solo proyecto' },
    { valor: '3', texto: 'países con clientes: Cuba, México y República Dominicana' },
  ],
  destacados: [
    {
      id: 'movilexxx',
      anio: '2026',
      categoria: 'Sistema de gestión + web pública',
      nombre: 'MOVILEXXX',
      cliente: 'Taller de reparación de móviles · La Habana, Cuba',
      resumen:
        'Sistema completo para un taller de reparación de móviles en La Habana: los clientes ven servicios y precios y consultan el estado de su reparación; el negocio controla órdenes, caja, ventas e inventario.',
      reto:
        'El taller necesitaba un solo lugar para registrar cada equipo que entra, saber en todo momento en qué estado está cada reparación, vender accesorios y llevar la caja en dos monedas (CUP y USD). Y quería que sus clientes pudieran ver servicios, precios y el estado de su equipo sin tener que llamar.',
      puntos: [
        'Panel con órdenes, punto de venta, caja en CUP y USD, compras, comisiones y reportes.',
        'Roles (administrador, técnico, recepción), auditoría y copias de seguridad.',
        'API en NestJS con validación, límite de peticiones y cabeceras de seguridad.',
        'Más de 130 pruebas automáticas: unitarias, de API y de navegador con Playwright.',
      ],
      resultados: [
        'Cada equipo queda registrado con su ticket, su falla, su presupuesto y su historial.',
        'El cliente consulta el estado de su reparación desde la web, sin llamar.',
        'Ventas, caja y cierre del día en CUP y USD, con la tasa de cambio a mano.',
        'Reportes de ventas, gastos y deudas al momento, exportables a Excel.',
      ],
      stack: ['Angular 22 SSR', 'Angular Material', 'Tailwind', 'NestJS 12', 'Drizzle', 'PostgreSQL', 'Vercel', 'Neon'],
      demo: 'https://movilexxx-one.vercel.app',
      img: P + 'movilexxx.webp',
      imgMovil: P + 'movilexxx-movil.webp',
      alt: 'Portada de la web de MOVILEXXX, taller de reparación de iPhone',
      galeria: [
        { src: PANEL + 'movilexxx-inicio.webp', alt: 'Panel de inicio: equipos en el taller, caja del día y órdenes por estado' },
        { src: PANEL + 'movilexxx-pos.webp', alt: 'Punto de venta: productos, cantidades y total en CUP o USD' },
        { src: PANEL + 'movilexxx-orden-nueva.webp', alt: 'Recepción de un equipo: cliente, falla, presupuesto, garantía y técnico' },
        { src: PANEL + 'movilexxx-inventario.webp', alt: 'Inventario con costo, precio y existencias de cada producto' },
        { src: P + 'movilexxx.webp', alt: 'Web pública del taller' },
        { src: P + 'movilexxx-servicios.webp', alt: 'Servicios y precios por modelo en la web pública' },
        { src: P + 'movilexxx-movil.webp', alt: 'La web pública en el móvil', movil: true },
        { src: P + 'movilexxx-servicios-movil.webp', alt: 'Servicios en el móvil', movil: true },
      ],
    },
    {
      id: 'espacios',
      anio: '2025 – 2026',
      categoria: 'Plataforma inmobiliaria · República Dominicana',
      nombre: 'Espacios RD',
      cliente: 'Portal inmobiliario · República Dominicana',
      resumen:
        'Portal de bienes raíces para un cliente dominicano: los visitantes buscan casas, villas y apartamentos en venta o renta en los mejores destinos del país, y los agentes publican y gestionan sus propiedades desde su propio panel.',
      reto:
        'El cliente quería un portal propio donde cualquiera pudiera encontrar propiedades por zona, tipo y precio, y donde varios agentes publicaran sus anuncios sin depender de él, pero con control total sobre lo que se publica y sobre la imagen de la marca.',
      puntos: [
        'Buscador por tipo, características, precio y ubicación (provincia, municipio, barrio y sector).',
        'Portada con carrusel de fotos que el administrador cambia sin tocar código.',
        'Panel para agentes: publicar propiedades, ordenar fotos arrastrándolas y redactar descripciones con formato.',
        'Panel de administración con moderación de anuncios, verificación de agentes, tipos, características y apariencia.',
        'Contrato de corretaje que se genera en PDF y sección jurídica editable.',
      ],
      resultados: [
        'Los agentes publican y actualizan sus propiedades por su cuenta.',
        'El administrador aprueba cada anuncio y verifica a cada agente antes de que aparezca.',
        'Portada, textos legales y apariencia se cambian desde el panel, sin programador.',
        'El contrato de corretaje sale en PDF listo para firmar.',
      ],
      stack: ['React 19', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Docker'],
      demo: 'https://espaciosrd.com',
      img: P + 'espacios.webp',
      imgMovil: P + 'espacios-movil.webp',
      alt: 'Portada de Espacios RD con el buscador de propiedades sobre la foto de una villa',
      galeria: [
        { src: P + 'espacios.webp', alt: 'Portada con el buscador de propiedades' },
        { src: P + 'espacios-movil.webp', alt: 'El portal en el móvil', movil: true },
      ],
    },
    {
      id: 'branak',
      anio: '2026 – hoy',
      categoria: 'Plataforma educativa en tiempo real',
      nombre: 'Branak',
      cliente: 'Academia de idiomas en línea · trabajo en equipo',
      resumen:
        'Plataforma de clases de idiomas en línea para profesionales y empresas, con reservas y aula virtual. Formo parte del equipo que la desarrolla: integré un libro digital con una pizarra colaborativa donde profesor y alumno trabajan a la vez, en vivo.',
      reto:
        'Durante las clases, profesor y alumno tenían que saltar entre el libro y otras herramientas para explicar y practicar. Hacía falta que el libro y la pizarra vivieran en el mismo espacio y que todo lo que uno hiciera lo viera el otro al instante.',
      puntos: [
        'Libro digital y pizarra unidos en un solo espacio: se pasa de uno a otro con un clic.',
        'Dibujos y cambios de página sincronizados al instante entre todos los de la clase (Socket.IO).',
        'Clase en pantalla completa con las herramientas siempre a mano, sin distracciones.',
        'Cada rama genera su propio entorno de pruebas en AWS Amplify antes de pasar a producción.',
      ],
      resultados: [
        'Profesor y alumno trabajan sobre la misma página, en vivo.',
        'Menos cambios de herramienta y clases más fluidas.',
        'Cada cambio se prueba en su propio entorno antes de llegar a los alumnos.',
      ],
      stack: ['React', 'Node.js', 'Express', 'Socket.IO', 'AWS Amplify', 'AppSync / GraphQL', 'DynamoDB', 'S3'],
      demo: 'https://www.branak.com',
      img: P + 'branak.webp',
      imgMovil: P + 'branak-movil.webp',
      alt: 'Portada de Branak, clases de idiomas para profesionales',
      galeria: [
        { src: P + 'branak.webp', alt: 'Portada de Branak' },
        { src: P + 'branak-movil.webp', alt: 'Branak en el móvil', movil: true },
      ],
    },
    {
      id: 'ninas',
      anio: '2026',
      categoria: 'Tienda en línea + panel de negocio',
      nombre: "Nina's Mascotas",
      cliente: 'Tienda de artículos para mascotas con dos locales · Cuba',
      resumen:
        'Tienda en línea de artículos para mascotas con dos locales: el cliente compra sin registrarse y sigue su pedido; la dueña gestiona todo desde un panel con punto de venta.',
      reto:
        'La tienda quería vender por internet sin perder el control de lo que vende en sus locales: un mismo inventario para la web y el mostrador, la caja y los gastos al día, y que los clientes pudieran pedir fácil, incluso por WhatsApp.',
      puntos: [
        'Catálogo con filtros por mascota, carrito, pedidos y seguimiento por código.',
        'Punto de venta con ticket, inventario con tallas y colores, clientes, caja y gastos.',
        'Pedido directo por WhatsApp y precios en dos monedas.',
        'Copia de seguridad diaria de la base de datos con GitHub Actions y Docker.',
      ],
      resultados: [
        'Pedidos de la web y ventas del mostrador descuentan del mismo inventario.',
        'La dueña ve de un vistazo ventas, ganancia, caja y lo que hay que reponer.',
        'Los clientes compran sin registrarse y siguen su pedido con un código.',
        'Una copia de seguridad diaria protege los datos del negocio.',
      ],
      stack: ['Angular 22 SSR', 'NestJS 12', 'PostgreSQL', 'GitHub Actions', 'Docker', 'Vercel Blob', 'Neon'],
      demo: 'https://ninas-mascotas.vercel.app',
      img: P + 'ninas.webp',
      imgMovil: P + 'ninas-movil.webp',
      alt: "Portada de la tienda en línea Nina's Mascotas",
      galeria: [
        { src: PANEL + 'ninas-inicio.webp', alt: 'Panel de inicio: ventas, pedidos, caja y productos por reponer' },
        { src: PANEL + 'ninas-pos.webp', alt: 'Punto de venta de la tienda física' },
        { src: PANEL + 'ninas-productos.webp', alt: 'Catálogo con precio, costo y existencias' },
        { src: P + 'ninas.webp', alt: 'Portada de la tienda en línea' },
        { src: P + 'ninas-tienda.webp', alt: 'Catálogo con filtros por mascota' },
        { src: P + 'ninas-movil.webp', alt: 'La tienda en el móvil', movil: true },
        { src: P + 'ninas-tienda-movil.webp', alt: 'Catálogo en el móvil', movil: true },
      ],
    },
    {
      id: 'logopeda',
      anio: '2026',
      categoria: 'Web profesional',
      nombre: 'Logopeda en Ciudad de México',
      cliente: 'Terapeuta de lenguaje · Ciudad de México',
      resumen:
        'Web personal para una terapeuta de lenguaje con más de 30 años de experiencia: transmite confianza, explica sus servicios y convierte visitas en consultas por WhatsApp.',
      reto:
        'Una profesional con más de 30 años de experiencia necesitaba una presencia en internet a la altura de su trayectoria: que explicara bien sus servicios, mostrara opiniones reales y llevara a las familias a escribirle, con la posibilidad de moderar ella misma lo que se publica.',
      puntos: [
        'Currículum, servicios, experiencias, reseñas y preguntas del público.',
        'Comentarios sin registro y con moderación desde un panel privado.',
        'Diseño cálido pensado para su marca personal, rápido y optimizado para Google.',
      ],
      resultados: [
        'Las visitas llegan a su WhatsApp con un solo toque desde cualquier página.',
        'Ella misma aprueba reseñas y comentarios antes de que se publiquen.',
        'Una web rápida y preparada para aparecer en Google.',
      ],
      stack: ['Angular 22 SSR', 'Material 3', 'Tailwind', 'NestJS', 'PostgreSQL', 'Vercel'],
      demo: 'https://yanire-logopeda.vercel.app',
      img: P + 'logopeda.webp',
      imgMovil: P + 'logopeda-movil.webp',
      alt: 'Portada de la web profesional de una logopeda en Ciudad de México',
      galeria: [
        { src: P + 'logopeda.webp', alt: 'Portada de la web' },
        { src: P + 'logopeda-servicios.webp', alt: 'Servicios explicados para cada etapa de la vida' },
        { src: P + 'logopeda-sobre-mi.webp', alt: 'Página «Sobre mí» con su trayectoria' },
        { src: P + 'logopeda-movil.webp', alt: 'La web en el móvil', movil: true },
      ],
    },
  ] as Destacado[],
  otros: [
    {
      anio: '2026',
      categoria: 'Aplicación en tiempo real',
      nombre: 'Chat en tiempo real',
      descripcion:
        'Mensajería instantánea construida desde cero, al estilo de Slack o WhatsApp Web: los mensajes aparecen al momento en todas las pantallas, sin recargar. Es la misma base que sirve para un chat de soporte en tu web, la comunicación interna de un equipo o una comunidad de clientes.',
      puntos: [
        'Entrar solo con un nombre: sin registro, sin contraseñas, sin correo.',
        'Canal general y mensajes privados uno a uno, con avisos de mensajes sin leer.',
        'Usuarios en línea y el aviso de «escribiendo…» en vivo.',
        'Editar y borrar mensajes; el historial queda guardado aunque cierres la página.',
        'Modo claro y oscuro, y diseño adaptado al móvil.',
      ],
      stack: ['React 19', 'Vite', 'Node.js', 'Express', 'Socket.IO', 'SQLite'],
      repo: { nombre: 'chat-de-prueba', url: 'https://github.com/alexandrolc-dev/chat-de-prueba' },
      url: 'chat en vivo · React + Socket.IO',
      img: P + 'chat.webp',
      imgExtra: P + 'chat-movil.webp',
      extraMovil: true,
      alt: 'Conversación en el chat en tiempo real, con usuarios en línea y el aviso de escribiendo',
    },
    {
      anio: '2026',
      categoria: 'Web institucional',
      nombre: 'IPVCE Vladimir Ilich Lenin',
      descripcion:
        'Sitio institucional para el IPVCE Vladimir Ilich Lenin, la escuela preuniversitaria de ciencias exactas de La Habana, con identidad visual propia en cada sección. Incluye además una plataforma de inscripción a un maratón con formularios que validan los datos mientras se escriben.',
      puntos: [
        'Portada en carrusel a pantalla completa con accesos directos a cada sección.',
        'Historia de la escuela con texto e imágenes, y galería con visor y zoom.',
        'Formularios reactivos con validaciones personalizadas para inscripción y contacto.',
        'Diseño responsivo para móvil, tableta y escritorio.',
      ],
      stack: ['Angular', 'Angular Material', 'Reactive Forms', 'SCSS'],
      repo: { nombre: 'IPVC-Lenin', url: 'https://github.com/alexandrolc-dev/IPVC-Lenin' },
      url: 'ipvce-lenin · sitio institucional',
      img: P + 'ipvc-hero.webp',
      imgExtra: P + 'ipvc-galeria.webp',
      extraMovil: false,
      alt: 'Portada del sitio del IPVCE Vladimir Ilich Lenin',
    },
  ] as Proyecto[],
  herramientas: {
    Frontend: { titulo: 'Lo que ven tus clientes', texto: 'Interfaces bonitas, rápidas y cómodas en cualquier pantalla.' },
    Backend: { titulo: 'El motor de tu negocio', texto: 'Servidores seguros que guardan pedidos, ventas y usuarios.' },
    'Bases de datos': { titulo: 'Tus datos, a salvo', texto: 'Información ordenada, con copias de seguridad y búsquedas al instante.' },
    'Nube y DevOps': { titulo: 'Siempre en línea', texto: 'Publicación en la nube, dominios y actualizaciones sin cortes.' },
    'Calidad y diseño': { titulo: 'Cuidado al detalle', texto: 'Diseño previo y pruebas automáticas para que nada falle.' },
  } as Record<string, { titulo: string; texto: string; grupo?: string }>,
  servicios: [
    {
      icono: 'analisis',
      titulo: 'Análisis y asesoría',
      texto: 'Entiendo cómo funciona tu negocio, qué necesitas y qué te frena, y te propongo la mejor solución con alcance, plazo y precio claros.',
    },
    {
      icono: 'web',
      titulo: 'Desarrollo pensado para ti',
      texto: 'Webs para negocios y profesionales, tiendas en línea y sistemas de gestión (inventario, caja, punto de venta, órdenes) hechos según cómo trabajas.',
    },
    {
      icono: 'calidad',
      titulo: 'Pruebas y calidad',
      texto: 'Todo se prueba antes de entregarlo, en el móvil, en el ordenador y con pruebas automáticas, para que funcione bien desde el primer día.',
    },
    {
      icono: 'coordinacion',
      titulo: 'Seguimiento del proyecto',
      texto: 'Sabes en todo momento cómo va: ves avances reales en un enlace de prueba, opinas en cada etapa y se cumplen los plazos acordados.',
    },
    {
      icono: 'nube',
      titulo: 'Mantenimiento y mejoras',
      texto: 'Lo dejo funcionando en internet con dominio y copias de seguridad, y lo hago crecer con nuevas funciones cuando tu negocio lo pida.',
    },
    {
      icono: 'soporte',
      titulo: 'Soporte y capacitación',
      texto: 'Te enseño a ti y a tu equipo a usarlo, y respondo rápido ante cualquier duda, problema o contratiempo.',
    },
  ],
  experiencia: [
    {
      periodo: '2026 – hoy',
      rol: 'Desarrollador Full Stack independiente',
      lugar: 'Clientes en Cuba, México y República Dominicana',
      texto: 'Diseño, desarrollo, publicación y mantenimiento de webs y sistemas para negocios.',
    },
    {
      periodo: '2026 – hoy',
      rol: 'Desarrollador Full Stack',
      lugar: 'Branak · plataforma de clases en línea',
      texto:
        'Libro digital integrado con una pizarra colaborativa en tiempo real (Socket.IO) para clases en vivo. React, Node, AWS Amplify, AppSync/GraphQL y DynamoDB, con entornos de prueba automáticos por rama.',
    },
    {
      periodo: '2024 – 2025',
      rol: 'Desarrollador Full Stack',
      lugar: 'Aplicaciones con NestJS, React y Angular',
      texto: 'APIs REST seguras, microservicios, tableros de monitoreo con Grafana y Elasticsearch, servicios en Docker.',
    },
    {
      periodo: '2023 – 2024',
      rol: 'Desarrollador Web',
      lugar: 'Portal con microservicios',
      texto: 'Integración de APIs entre servicios y despliegue y mantenimiento en producción.',
    },
    {
      periodo: '2025',
      rol: 'Ingeniero en Ciencias Informáticas',
      lugar: 'Universidad de las Ciencias Informáticas (UCI)',
      texto: 'Tesis: sistema de gestión de eventos para videovigilancia. Inglés B1+ certificado.',
    },
  ],
  proceso: [
    { paso: '01', titulo: 'Conversamos', texto: 'Me cuentas tu negocio por WhatsApp y qué quieres lograr. Sin compromiso.' },
    { paso: '02', titulo: 'Propuesta clara', texto: 'Te envío alcance, diseño, plazo y precio antes de empezar.' },
    { paso: '03', titulo: 'Construcción', texto: 'Ves avances reales en un enlace de prueba y opinas en cada etapa.' },
    { paso: '04', titulo: 'Publicación y soporte', texto: 'Tu web queda en internet, te enseño a usarla y sigo a tu lado.' },
  ],
  faq: [
    {
      p: '¿Cuánto tarda?',
      r: 'Depende de lo que necesites: una web sencilla se hace en pocas semanas y un sistema completo puede llevar algunos meses. Antes de empezar te doy un plazo concreto por escrito, y mientras tanto vas viendo los avances en un enlace de prueba.',
    },
    {
      p: '¿Cuánto cuesta?',
      r: 'Depende del alcance del proyecto. Después de la primera conversación, que no tiene ningún costo, te envío una propuesta con el precio y todo lo que incluye, antes de empezar a trabajar.',
    },
    {
      p: '¿Puedo cambiar los textos yo mismo?',
      r: 'Sí. Si lo necesitas, incluyo un panel de administración para que cambies textos, fotos, precios o productos sin tocar código, como en las tiendas y webs de este portafolio.',
    },
    {
      p: '¿Qué pasa después de publicarla?',
      r: 'Te enseño a usarla, queda funcionando en internet con copias de seguridad y sigo disponible para cambios, mejoras o cualquier duda que tengas.',
    },
    {
      p: '¿Trabajas con clientes de fuera de Cuba?',
      r: 'Sí. Trabajo en remoto y ya tengo clientes en México y República Dominicana. Hablamos por WhatsApp o por correo y ves cada avance en línea, estés donde estés.',
    },
    {
      p: '¿Se verá bien en el móvil y aparecerá en Google?',
      r: 'Sí. Todos mis proyectos se adaptan a móvil, tableta y ordenador, cargan rápido y están preparados para que Google los encuentre.',
    },
  ],
};

export type Contenido = typeof ES;

// ---------------------------------------------------------------- English

const EN: Contenido = {
  lengua: 'en',
  meta: {
    titulo: 'Manuel Alexandro · Full Stack Developer | Complete websites and systems for your business',
    descripcion:
      'Full stack developer: complete websites, online stores and management systems with Angular, NestJS and PostgreSQL. Real projects in production. Message me on WhatsApp.',
  },
  titulo: 'Full Stack Developer',
  ubicacion: 'Cuba · Remote work',
  mensajeWa: "Hi Manuel, I saw your portfolio and I'm interested in a website or system for my business.",
  nav: [
    { id: 'proyectos', texto: 'Projects' },
    { id: 'servicios', texto: 'Services' },
    { id: 'herramientas', texto: 'Tools' },
    { id: 'experiencia', texto: 'Experience' },
    { id: 'preguntas', texto: 'FAQ' },
  ],
  ui: {
    inicio: 'Home',
    menu: 'Open menu',
    temaClaro: 'Switch to light mode',
    temaOscuro: 'Switch to dark mode',
    otroIdioma: 'Ver en español',
    hablemos: "Let's talk",
    escribeme: 'Message me on WhatsApp',
    disponible: 'Available for new projects',
    rota: [
      { a: 'websites & systems', b: 'Complete' },
      { a: 'e-commerce stores', b: 'Complete' },
      { a: 'management systems', b: 'Complete' },
      { a: 'point-of-sale systems', b: 'Complete' },
    ],
    oroPrimero: true,
    heroFin: 'that grow your business.',
    heroIntro1: "I'm",
    heroIntro2:
      ", a full stack developer. I listen to what your business needs and turn it into a website or system built for you: elegant, fast and easy to use. I'm with you from the first conversation until it's up and running, and beyond.",
    presupuesto: 'Get a quote',
    verProyectos: 'See projects',
    enProduccion: 'platforms in production',
    proyEyebrow: 'Featured projects',
    proyH2a: 'Real businesses,',
    proyH2b: 'running today.',
    proyTexto: 'Complete systems built for each client, live and in daily use. Go ahead and try them.',
    verVivo: 'See it live',
    verCaso: 'Read the case study',
    porDentro: 'Inside',
    verCapturas: 'See screenshots',
    abrirGaleria: 'Open the gallery of',
    masEyebrow: 'More work',
    masH2a: 'Ideas that',
    masH2b: 'come to life.',
    masTexto: 'Open-source projects on GitHub: you can see exactly how I work.',
    verGithub: 'See everything on GitHub',
    verCodigo: 'View code',
    servEyebrow: 'Services',
    servH2a: 'What I can do',
    servH2b: 'for your business',
    servTexto: "I'm with you every step of the way: from understanding what you need to seeing your system run and grow with you.",
    herrEyebrow: 'Tools',
    herrH2a: '',
    herrH2b: 'Top-tier',
    herrH2c: 'technology for your project.',
    herrTexto:
      'The same tools used by the big tech companies, chosen so your site is fast, secure and easy to grow.',
    especialidad: 'My specialty',
    especialidadTexto:
      'The trio I build almost all my projects with: the interface, the server and the database, all in TypeScript. The result: solid systems that stay easy to change over the years.',
    trayectoria: 'Career',
    experiencia: 'Experience',
    sobreMi: 'About me',
    profesion: 'Computer Science Engineer',
    bio: 'I love turning the way a business works into a tool that saves it time and brings it customers. I take care of everything: design, code, database, launch and support, so you only deal with one person.',
    idiomas: ['Native Spanish', 'English B1+', 'Remote work'],
    descargarCv: 'Download CV (PDF, Spanish)',
    procEyebrow: 'How I work',
    procH2a: 'Simple, clear',
    procH2b: 'and no surprises.',
    faqEyebrow: 'FAQ',
    faqH2a: 'Questions I',
    faqH2b: 'often get.',
    faqTexto: 'Have another question? Message me and I will answer personally.',
    contH2a: 'Have an idea?',
    contH2b: "Let's make it real.",
    contTexto: 'Tell me what you need and I will reply with a clear proposal. The first conversation is completely free.',
    contDirecto: 'Or reach me directly',
    clientesPaises: 'Clients in any country',
    formTitulo: 'Tell me about your project',
    formSub: 'Fill it in 20 seconds and WhatsApp opens with the message ready.',
    formNombre: 'Your name',
    formNombrePh: 'e.g. Mary Smith',
    formTipo: 'What do you need?',
    formTipos: ['Business website', 'Online store', 'Management system', 'Something else'],
    formPlazo: 'When for?',
    formPlazos: ['As soon as possible', 'Within 1 month', 'In 2–3 months', 'No rush'],
    formMensaje: 'Tell me a bit more (optional)',
    formMensajePh: 'My business is… and I would like…',
    formEnviar: 'Send via WhatsApp',
    formNota: 'Nothing is stored: the message opens in your WhatsApp so you can review it before sending.',
    formCerrar: 'Close',
    flotante: 'Message me',
    flotanteAria: 'Open the WhatsApp contact form',
    msgHola: "Hi Manuel, I'm",
    msgHolaSin: 'Hi Manuel,',
    msgNecesito: "I'm interested in:",
    msgPlazo: 'Timeline:',
    volver: 'All projects',
    cliente: 'Client',
    anio: 'Year',
    tecnologias: 'Technologies',
    reto: 'What they needed',
    solucion: 'What I built',
    resultado: 'What they gain',
    galeria: 'Gallery',
    galeriaH2: 'A look inside.',
    galeriaTexto: "Real screenshots of the system. Admin panels are shown with sample data to protect the client's information.",
    ampliar: 'Enlarge',
    ctaCaso: 'Want something like this for your business?',
    ctaCasoTexto: 'Tell me your idea and I will prepare a proposal tailored to you.',
    msgCaso: "Hi Manuel, I saw the {p} project in your portfolio and I'd like something similar for my business.",
    siguiente: 'Next project',
    anterior: 'Previous project',
    cerrar: 'Close',
    sigImagen: 'Next image',
    antImagen: 'Previous image',
    de: 'of',
    derechos: 'Made with Angular, Tailwind and plenty of coffee.',
  },
  cifras: [
    { valor: '5', texto: 'platforms in production for real businesses' },
    { valor: '+3', texto: 'years building web applications' },
    { valor: '130+', texto: 'automated tests in a single project' },
    { valor: '3', texto: 'countries with clients: Cuba, Mexico and the Dominican Republic' },
  ],
  destacados: [
    {
      id: 'movilexxx',
      anio: '2026',
      categoria: 'Management system + public website',
      nombre: 'MOVILEXXX',
      cliente: 'Phone repair shop · Havana, Cuba',
      resumen:
        'A complete system for a phone repair shop in Havana: customers browse services and prices and check the status of their repair; the business manages work orders, cash, sales and inventory.',
      reto:
        'The shop needed one place to log every device that comes in, know the status of each repair at any time, sell accessories and run the till in two currencies (CUP and USD). It also wanted customers to see services, prices and the status of their device without having to call.',
      puntos: [
        'Admin panel with work orders, point of sale, CUP and USD cash, purchases, commissions and reports.',
        'Roles (admin, technician, front desk), audit log and backups.',
        'NestJS API with validation, rate limiting and security headers.',
        'Over 130 automated tests: unit, API and browser tests with Playwright.',
      ],
      resultados: [
        'Every device is logged with its ticket, fault, quote and history.',
        'Customers check the status of their repair online, without calling.',
        'Sales, cash and end-of-day closing in CUP and USD, with the exchange rate at hand.',
        'Instant reports of sales, expenses and debts, exportable to Excel.',
      ],
      stack: ['Angular 22 SSR', 'Angular Material', 'Tailwind', 'NestJS 12', 'Drizzle', 'PostgreSQL', 'Vercel', 'Neon'],
      demo: 'https://movilexxx-one.vercel.app',
      img: P + 'movilexxx.webp',
      imgMovil: P + 'movilexxx-movil.webp',
      alt: 'Home page of MOVILEXXX, an iPhone repair shop',
      galeria: [
        { src: PANEL + 'movilexxx-inicio.webp', alt: "Dashboard: devices in the shop, today's cash and orders by status" },
        { src: PANEL + 'movilexxx-pos.webp', alt: 'Point of sale: products, quantities and total in CUP or USD' },
        { src: PANEL + 'movilexxx-orden-nueva.webp', alt: 'Device intake: customer, fault, quote, warranty and technician' },
        { src: PANEL + 'movilexxx-inventario.webp', alt: 'Inventory with cost, price and stock for each product' },
        { src: P + 'movilexxx.webp', alt: "The shop's public website" },
        { src: P + 'movilexxx-servicios.webp', alt: 'Services and prices by model on the public website' },
        { src: P + 'movilexxx-movil.webp', alt: 'The public website on mobile', movil: true },
        { src: P + 'movilexxx-servicios-movil.webp', alt: 'Services on mobile', movil: true },
      ],
    },
    {
      id: 'espacios',
      anio: '2025 – 2026',
      categoria: 'Real estate platform · Dominican Republic',
      nombre: 'Espacios RD',
      cliente: 'Real estate portal · Dominican Republic',
      resumen:
        'A real estate portal for a Dominican client: visitors search houses, villas and apartments for sale or rent in the best destinations of the country, and agents publish and manage their listings from their own dashboard.',
      reto:
        'The client wanted its own portal where anyone could find properties by area, type and price, and where several agents could publish listings on their own, while keeping full control over what gets published and over the brand image.',
      puntos: [
        'Search by type, features, price and location (province, municipality, neighborhood and sector).',
        'Home page carousel that the admin changes without touching code.',
        'Agent dashboard: publish listings, reorder photos by dragging and write formatted descriptions.',
        'Admin panel with listing moderation, agent verification, types, features and appearance.',
        'Brokerage contract generated as a PDF and an editable legal section.',
      ],
      resultados: [
        'Agents publish and update their listings on their own.',
        'The admin approves every listing and verifies every agent before it goes live.',
        'Home page, legal texts and appearance are changed from the panel, no developer needed.',
        'The brokerage contract comes out as a PDF, ready to sign.',
      ],
      stack: ['React 19', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Docker'],
      demo: 'https://espaciosrd.com',
      img: P + 'espacios.webp',
      imgMovil: P + 'espacios-movil.webp',
      alt: 'Espacios RD home page with the property search over a villa photo',
      galeria: [
        { src: P + 'espacios.webp', alt: 'Home page with the property search' },
        { src: P + 'espacios-movil.webp', alt: 'The portal on mobile', movil: true },
      ],
    },
    {
      id: 'branak',
      anio: '2026 – today',
      categoria: 'Real-time learning platform',
      nombre: 'Branak',
      cliente: 'Online language school · team work',
      resumen:
        'An online language-learning platform for professionals and companies, with bookings and a virtual classroom. I am part of the team that builds it: I integrated a digital book with a collaborative whiteboard where teacher and student work together, live.',
      reto:
        'During lessons, teacher and student had to jump between the book and other tools to explain and practice. The book and the whiteboard needed to live in the same space, with everything one of them did showing up instantly for the other.',
      puntos: [
        'Digital book and whiteboard in a single space: switch between them with one click.',
        'Drawings and page changes synced instantly for everyone in the class (Socket.IO).',
        'Full-screen lesson with the tools always at hand, no distractions.',
        'Every branch gets its own test environment on AWS Amplify before going to production.',
      ],
      resultados: [
        'Teacher and student work on the same page, live.',
        'Fewer tool switches and smoother lessons.',
        'Every change is tested in its own environment before it reaches students.',
      ],
      stack: ['React', 'Node.js', 'Express', 'Socket.IO', 'AWS Amplify', 'AppSync / GraphQL', 'DynamoDB', 'S3'],
      demo: 'https://www.branak.com',
      img: P + 'branak.webp',
      imgMovil: P + 'branak-movil.webp',
      alt: 'Branak home page, language lessons for professionals',
      galeria: [
        { src: P + 'branak.webp', alt: 'Branak home page' },
        { src: P + 'branak-movil.webp', alt: 'Branak on mobile', movil: true },
      ],
    },
    {
      id: 'ninas',
      anio: '2026',
      categoria: 'Online store + business dashboard',
      nombre: "Nina's Mascotas",
      cliente: 'Pet supply store with two locations · Cuba',
      resumen:
        'An online pet supply store with two physical locations: customers buy without signing up and track their order; the owner runs everything from a dashboard with a point of sale.',
      reto:
        'The store wanted to sell online without losing control of what it sells in its shops: one inventory for the website and the counter, up-to-date cash and expenses, and an easy way for customers to order, even via WhatsApp.',
      puntos: [
        'Catalog with pet filters, cart, orders and tracking by code.',
        'Point of sale with receipts, inventory with sizes and colors, customers, cash and expenses.',
        'Direct ordering via WhatsApp and prices in two currencies.',
        'Daily database backup with GitHub Actions and Docker.',
      ],
      resultados: [
        'Web orders and in-store sales draw from the same inventory.',
        'The owner sees sales, profit, cash and what to restock at a glance.',
        'Customers buy without signing up and track their order with a code.',
        'A daily backup keeps the business data safe.',
      ],
      stack: ['Angular 22 SSR', 'NestJS 12', 'PostgreSQL', 'GitHub Actions', 'Docker', 'Vercel Blob', 'Neon'],
      demo: 'https://ninas-mascotas.vercel.app',
      img: P + 'ninas.webp',
      imgMovil: P + 'ninas-movil.webp',
      alt: "Home page of the Nina's Mascotas online store",
      galeria: [
        { src: PANEL + 'ninas-inicio.webp', alt: 'Dashboard: sales, orders, cash and products to restock' },
        { src: PANEL + 'ninas-pos.webp', alt: 'Point of sale for the physical store' },
        { src: PANEL + 'ninas-productos.webp', alt: 'Catalog with price, cost and stock' },
        { src: P + 'ninas.webp', alt: 'Online store home page' },
        { src: P + 'ninas-tienda.webp', alt: 'Catalog with pet filters' },
        { src: P + 'ninas-movil.webp', alt: 'The store on mobile', movil: true },
        { src: P + 'ninas-tienda-movil.webp', alt: 'Catalog on mobile', movil: true },
      ],
    },
    {
      id: 'logopeda',
      anio: '2026',
      categoria: 'Professional website',
      nombre: 'Speech therapist in Mexico City',
      cliente: 'Speech and language therapist · Mexico City',
      resumen:
        'A personal website for a speech therapist with over 30 years of experience: it builds trust, explains her services and turns visits into WhatsApp enquiries.',
      reto:
        'A professional with over 30 years of experience needed an online presence that matched her career: one that explained her services well, showed real reviews and led families to contact her, while letting her moderate what gets published.',
      puntos: [
        'Résumé, services, stories, reviews and questions from the public.',
        'Comments without sign-up, moderated from a private dashboard.',
        'A warm design built for her personal brand, fast and optimized for Google.',
      ],
      resultados: [
        'Visitors reach her WhatsApp with one tap from any page.',
        'She approves reviews and comments herself before they go live.',
        'A fast website, ready to show up on Google.',
      ],
      stack: ['Angular 22 SSR', 'Material 3', 'Tailwind', 'NestJS', 'PostgreSQL', 'Vercel'],
      demo: 'https://yanire-logopeda.vercel.app',
      img: P + 'logopeda.webp',
      imgMovil: P + 'logopeda-movil.webp',
      alt: 'Home page of the professional website of a speech therapist in Mexico City',
      galeria: [
        { src: P + 'logopeda.webp', alt: 'Website home page' },
        { src: P + 'logopeda-servicios.webp', alt: 'Services explained for every stage of life' },
        { src: P + 'logopeda-sobre-mi.webp', alt: '“About me” page with her career' },
        { src: P + 'logopeda-movil.webp', alt: 'The website on mobile', movil: true },
      ],
    },
  ],
  otros: [
    {
      ...ES.otros[0],
      categoria: 'Real-time application',
      nombre: 'Real-time chat',
      descripcion:
        'Instant messaging built from scratch, in the style of Slack or WhatsApp Web: messages show up instantly on every screen, no reloading. It is the same foundation for a support chat on your website, internal team communication or a customer community.',
      puntos: [
        'Join with just a name: no sign-up, no passwords, no email.',
        'General channel and one-to-one private messages, with unread alerts.',
        'Online users and a live “typing…” indicator.',
        'Edit and delete messages; history is kept even if you close the page.',
        'Light and dark mode, and a mobile-friendly design.',
      ],
      url: 'live chat · React + Socket.IO',
      alt: 'A conversation in the real-time chat, with online users and the typing indicator',
    },
    {
      ...ES.otros[1],
      categoria: 'Institutional website',
      descripcion:
        'Institutional website for the IPVCE Vladimir Ilich Lenin, the exact-sciences pre-university school in Havana, with its own visual identity in each section. It also includes a marathon sign-up platform with forms that validate data as you type.',
      puntos: [
        'Full-screen carousel home page with shortcuts to every section.',
        'School history with text and images, and a gallery with viewer and zoom.',
        'Reactive forms with custom validation for sign-up and contact.',
        'Responsive design for mobile, tablet and desktop.',
      ],
      url: 'ipvce-lenin · institutional site',
      alt: 'Home page of the IPVCE Vladimir Ilich Lenin website',
    },
  ],
  herramientas: {
    Frontend: { titulo: 'What your customers see', texto: 'Beautiful, fast and comfortable interfaces on any screen.' },
    Backend: { titulo: 'The engine of your business', texto: 'Secure servers that store orders, sales and users.' },
    'Bases de datos': { grupo: 'Databases', titulo: 'Your data, safe', texto: 'Organized information, with backups and instant search.' },
    'Nube y DevOps': { grupo: 'Cloud & DevOps', titulo: 'Always online', texto: 'Cloud hosting, domains and updates without downtime.' },
    'Calidad y diseño': { grupo: 'Quality & design', titulo: 'Attention to detail', texto: 'Design up front and automated tests so nothing breaks.' },
  },
  servicios: [
    {
      icono: 'analisis',
      titulo: 'Analysis and consulting',
      texto: 'I learn how your business works, what you need and what holds you back, and propose the best solution with a clear scope, timeline and price.',
    },
    {
      icono: 'web',
      titulo: 'Development built for you',
      texto: 'Websites for businesses and professionals, online stores and management systems (inventory, cash, point of sale, work orders) built around how you work.',
    },
    {
      icono: 'calidad',
      titulo: 'Testing and quality',
      texto: 'Everything is tested before delivery, on mobile, on desktop and with automated tests, so it works well from day one.',
    },
    {
      icono: 'coordinacion',
      titulo: 'Project follow-up',
      texto: 'You always know where things stand: you see real progress on a preview link, give feedback at every stage and deadlines are met.',
    },
    {
      icono: 'nube',
      titulo: 'Maintenance and improvements',
      texto: 'I keep it running online with a domain and backups, and grow it with new features whenever your business needs them.',
    },
    {
      icono: 'soporte',
      titulo: 'Support and training',
      texto: 'I teach you and your team how to use it, and respond quickly to any question, issue or setback.',
    },
  ],
  experiencia: [
    {
      periodo: '2026 – today',
      rol: 'Freelance Full Stack Developer',
      lugar: 'Clients in Cuba, Mexico and the Dominican Republic',
      texto: 'Design, development, launch and maintenance of websites and systems for businesses.',
    },
    {
      periodo: '2026 – today',
      rol: 'Full Stack Developer',
      lugar: 'Branak · online lessons platform',
      texto:
        'Digital book integrated with a real-time collaborative whiteboard (Socket.IO) for live lessons. React, Node, AWS Amplify, AppSync/GraphQL and DynamoDB, with automatic test environments per branch.',
    },
    {
      periodo: '2024 – 2025',
      rol: 'Full Stack Developer',
      lugar: 'Applications with NestJS, React and Angular',
      texto: 'Secure REST APIs, microservices, monitoring dashboards with Grafana and Elasticsearch, Docker services.',
    },
    {
      periodo: '2023 – 2024',
      rol: 'Web Developer',
      lugar: 'Microservices portal',
      texto: 'API integration between services, and deployment and maintenance in production.',
    },
    {
      periodo: '2025',
      rol: 'Computer Science Engineer',
      lugar: 'University of Informatics Sciences (UCI)',
      texto: 'Thesis: event management system for video surveillance. Certified English B1+.',
    },
  ],
  proceso: [
    { paso: '01', titulo: "Let's talk", texto: 'Tell me about your business on WhatsApp and what you want to achieve. No commitment.' },
    { paso: '02', titulo: 'Clear proposal', texto: 'I send you scope, design, timeline and price before starting.' },
    { paso: '03', titulo: 'Build', texto: 'You see real progress on a preview link and give feedback at every stage.' },
    { paso: '04', titulo: 'Launch and support', texto: 'Your site goes live, I show you how to use it and I stay by your side.' },
  ],
  faq: [
    {
      p: 'How long does it take?',
      r: 'It depends on what you need: a simple website takes a few weeks and a complete system can take a few months. Before starting I give you a concrete timeline in writing, and meanwhile you follow the progress on a preview link.',
    },
    {
      p: 'How much does it cost?',
      r: 'It depends on the scope of the project. After our first conversation, which is free, I send you a proposal with the price and everything it includes, before any work starts.',
    },
    {
      p: 'Can I edit the content myself?',
      r: 'Yes. If you need it, I include an admin panel so you can change texts, photos, prices or products without touching code, like the stores and websites in this portfolio.',
    },
    {
      p: 'What happens after launch?',
      r: 'I show you how to use it, it stays online with backups, and I remain available for changes, improvements or any questions you have.',
    },
    {
      p: 'Do you work with clients outside Cuba?',
      r: 'Yes. I work remotely and already have clients in Mexico and the Dominican Republic. We talk on WhatsApp or by email and you see every step online, wherever you are.',
    },
    {
      p: 'Will it look good on mobile and show up on Google?',
      r: 'Yes. All my projects adapt to mobile, tablet and desktop, load fast and are ready for Google to find them.',
    },
  ],
};

export const CONTENIDO: Record<Lengua, Contenido> = { es: ES, en: EN };
export const IDS_CASOS = ES.destacados.map((d) => d.id);
