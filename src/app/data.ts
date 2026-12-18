/** Contenido del portafolio (sale del CV y de los repositorios de GitHub). */

export const PERFIL = {
  nombre: 'Manuel Alexandro',
  apellidos: 'Legra Crespo',
  titulo: 'Desarrollador Full Stack',
  ubicacion: 'Cuba · Trabajo remoto',
  email: 'manualexandro09@gmail.com',
  whatsapp: '+53 5953 7618',
  whatsappUrl:
    'https://wa.me/5359537618?text=' +
    encodeURIComponent('Hola Manuel, vi tu portafolio y me interesa una web o sistema para mi negocio.'),
  github: 'https://github.com/alexandrolc-dev',
  cv: '/cv-manuel-legra.pdf',
};

export const CIFRAS = [
  { valor: '3', texto: 'sistemas en producción para negocios reales' },
  { valor: '+3', texto: 'años creando aplicaciones web' },
  { valor: '130+', texto: 'pruebas automáticas en un solo proyecto' },
  { valor: '2', texto: 'países con clientes: Cuba y México' },
];

export interface Destacado {
  id: string;
  anio: string;
  categoria: string;
  nombre: string;
  resumen: string;
  puntos: string[];
  stack: string[];
  demo?: string;
  img: string;
  imgMovil: string;
  alt: string;
}

export const DESTACADOS: Destacado[] = [
  {
    id: 'movilexxx',
    anio: '2026',
    categoria: 'Sistema de gestión + web pública',
    nombre: 'MOVILEXXX',
    resumen:
      'Sistema completo para un taller de reparación de móviles en La Habana: los clientes ven servicios y precios y consultan el estado de su reparación; el negocio controla órdenes, caja, ventas e inventario.',
    puntos: [
      'Panel con órdenes, punto de venta, caja en CUP y USD, compras, comisiones y reportes.',
      'Roles (administrador, técnico, recepción), auditoría y copias de seguridad.',
      'API en NestJS con validación, límite de peticiones y cabeceras de seguridad.',
      'Más de 130 pruebas automáticas: unitarias, de API y de navegador con Playwright.',
    ],
    stack: ['Angular 22 SSR', 'Angular Material', 'Tailwind', 'NestJS 12', 'Drizzle', 'PostgreSQL', 'Vercel', 'Neon'],
    demo: 'https://movilexxx-one.vercel.app',
    img: '/img/proyectos/movilexxx.jpg',
    imgMovil: '/img/proyectos/movilexxx-movil.jpg',
    alt: 'Portada de la web de MOVILEXXX, taller de reparación de iPhone',
  },
  {
    id: 'ninas',
    anio: '2026',
    categoria: 'Tienda en línea + panel de negocio',
    nombre: "Nina's Mascotas",
    resumen:
      'Tienda en línea de artículos para mascotas con dos locales: el cliente compra sin registrarse y sigue su pedido; la dueña gestiona todo desde un panel con punto de venta.',
    puntos: [
      'Catálogo con filtros por mascota, carrito, pedidos y seguimiento por código.',
      'Punto de venta con ticket, inventario con tallas y colores, clientes, caja y gastos.',
      'Pedido directo por WhatsApp y precios en dos monedas.',
      'Copia de seguridad diaria de la base de datos con GitHub Actions y Docker.',
    ],
    stack: ['Angular 22 SSR', 'NestJS 12', 'PostgreSQL', 'GitHub Actions', 'Docker', 'Vercel Blob', 'Neon'],
    demo: 'https://ninas-mascotas.vercel.app',
    img: '/img/proyectos/ninas.jpg',
    imgMovil: '/img/proyectos/ninas-movil.jpg',
    alt: "Portada de la tienda en línea Nina's Mascotas",
  },
  {
    id: 'logopeda',
    anio: '2026',
    categoria: 'Web profesional',
    nombre: 'Logopeda en Ciudad de México',
    resumen:
      'Web personal para una terapeuta de lenguaje con más de 30 años de experiencia: transmite confianza, explica sus servicios y convierte visitas en consultas por WhatsApp.',
    puntos: [
      'Currículum, servicios, experiencias, reseñas y preguntas del público.',
      'Comentarios sin registro y con moderación desde un panel privado.',
      'Diseño cálido a la medida de la marca personal, rápido y optimizado para Google.',
    ],
    stack: ['Angular 22 SSR', 'Material 3', 'Tailwind', 'NestJS', 'PostgreSQL', 'Vercel'],
    demo: 'https://yanire-logopeda.vercel.app',
    img: '/img/proyectos/logopeda.jpg',
    imgMovil: '/img/proyectos/logopeda-movil.jpg',
    alt: 'Portada de la web profesional de una logopeda en Ciudad de México',
  },
];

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

export const OTROS: Proyecto[] = [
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
    img: '/img/proyectos/chat.jpg',
    imgExtra: '/img/proyectos/chat-movil.jpg',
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
    img: '/img/proyectos/ipvc-hero.jpg',
    imgExtra: '/img/proyectos/ipvc-galeria.jpg',
    extraMovil: false,
    alt: 'Portada del sitio del IPVCE Vladimir Ilich Lenin',
  },
];

/** Grupos de herramientas: qué gana el cliente con cada uno. */
export const HERRAMIENTAS_INFO: Record<string, { titulo: string; texto: string }> = {
  Frontend: { titulo: 'Lo que ven tus clientes', texto: 'Interfaces bonitas, rápidas y cómodas en cualquier pantalla.' },
  Backend: { titulo: 'El motor de tu negocio', texto: 'Servidores seguros que guardan pedidos, ventas y usuarios.' },
  'Bases de datos': { titulo: 'Tus datos, a salvo', texto: 'Información ordenada, con copias de seguridad y búsquedas al instante.' },
  'Nube y DevOps': { titulo: 'Siempre en línea', texto: 'Publicación en la nube, dominios y actualizaciones sin cortes.' },
  'Calidad y diseño': { titulo: 'Cuidado al detalle', texto: 'Diseño previo y pruebas automáticas para que nada falle.' },
};

export const SERVICIOS = [
  {
    icono: 'web',
    titulo: 'Webs para negocios y profesionales',
    texto: 'Una presencia elegante que inspira confianza, carga rápido, se ve perfecta en el móvil y aparece en Google.',
  },
  {
    icono: 'tienda',
    titulo: 'Tiendas en línea',
    texto: 'Catálogo, carrito, pedidos por WhatsApp o transferencia, envíos por zonas y un panel para gestionar todo.',
  },
  {
    icono: 'panel',
    titulo: 'Sistemas de gestión a medida',
    texto: 'Inventario, caja, punto de venta, órdenes de trabajo, clientes y reportes, pensados para cómo trabaja tu negocio.',
  },
  {
    icono: 'nube',
    titulo: 'Publicación y mantenimiento',
    texto: 'Lo dejo funcionando en internet con dominio, copias de seguridad y soporte cuando lo necesites.',
  },
];

export const EXPERIENCIA = [
  {
    periodo: '2026 – hoy',
    rol: 'Desarrollador Full Stack independiente',
    lugar: 'Clientes en Cuba y México',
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
];

export const PROCESO = [
  { paso: '01', titulo: 'Conversamos', texto: 'Me cuentas tu negocio por WhatsApp y qué quieres lograr. Sin compromiso.' },
  { paso: '02', titulo: 'Propuesta clara', texto: 'Te envío alcance, diseño, plazo y precio antes de empezar.' },
  { paso: '03', titulo: 'Construcción', texto: 'Ves avances reales en un enlace de prueba y opinas en cada etapa.' },
  { paso: '04', titulo: 'Publicación y soporte', texto: 'Tu web queda en internet, te enseño a usarla y sigo a tu lado.' },
];
