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
  nombre: string;
  descripcion: string;
  stack: string[];
  repos: { nombre: string; url: string }[];
  img?: string;
}

export const OTROS: Proyecto[] = [
  {
    anio: '2026',
    nombre: 'Sitio institucional IPVCE Vladimir Ilich Lenin',
    descripcion:
      'Web institucional con portada en carrusel, historia de la escuela, galería con visor y diseño responsivo; además, plataforma de inscripción a un maratón con formularios reactivos.',
    stack: ['Angular', 'Angular Material', 'Reactive Forms', 'SCSS'],
    repos: [{ nombre: 'IPVC-Lenin', url: 'https://github.com/alexandrolc-dev/IPVC-Lenin' }],
    img: '/img/proyectos/ipvc-hero.jpg',
  },
  {
    anio: '2025 – 2026',
    nombre: 'Gestión de eventos para videovigilancia (tesis)',
    descripcion:
      'Servicios que transforman los eventos y logs de las cámaras en datos legibles, los indexan en Elasticsearch y los muestran en tableros de Grafana. Todo levantado con Docker Compose.',
    stack: ['NestJS', 'Elasticsearch', 'Grafana', 'Vue.js', 'SQLite', 'Docker Compose'],
    repos: [
      { nombre: 'logs-service', url: 'https://github.com/alexandrolc-dev/logs-service' },
      { nombre: 'log-transformer', url: 'https://github.com/alexandrolc-dev/log-transformer' },
    ],
  },
  {
    anio: '2026',
    nombre: 'Chat en tiempo real',
    descripcion:
      'Chat hecho desde cero: se entra solo con un nombre, mensajes guardados, indicador de «escribiendo…» y lista de usuarios en línea.',
    stack: ['React 19', 'Vite', 'Node.js', 'Express', 'Socket.IO', 'SQLite'],
    repos: [{ nombre: 'chat-de-prueba', url: 'https://github.com/alexandrolc-dev/chat-de-prueba' }],
  },
  {
    anio: '2026',
    nombre: 'Pedidos para restaurante · arquitectura hexagonal',
    descripcion:
      'Backend con puertos y adaptadores que separan la lógica del negocio de la base de datos y del framework: fácil de probar y de cambiar.',
    stack: ['NestJS', 'TypeScript', 'Arquitectura hexagonal'],
    repos: [{ nombre: 'gestion-pedidos', url: 'https://github.com/alexandrolc-dev/gestion-pedidos' }],
  },
];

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

export const TECNOLOGIAS = [
  'Angular',
  'TypeScript',
  'NestJS',
  'Node.js',
  'React',
  'PostgreSQL',
  'Tailwind CSS',
  'Angular Material',
  'Socket.IO',
  'GraphQL',
  'Docker',
  'GitHub Actions',
  'AWS Amplify',
  'DynamoDB',
  'Vercel',
  'Playwright',
  'Elasticsearch',
  'Grafana',
  'Vue.js',
];

export const STACK = [
  { grupo: 'Frontend', items: 'Angular 16–22 (SSR, Signals, Reactive Forms), React, Vue.js, Angular Material, Tailwind CSS' },
  { grupo: 'Backend', items: 'NestJS, Node.js, Express, Socket.IO, APIs REST, GraphQL, Drizzle, TypeORM, Zod, JWT' },
  { grupo: 'Datos', items: 'PostgreSQL (Neon), SQLite, DynamoDB, Elasticsearch' },
  { grupo: 'Nube y DevOps', items: 'Vercel, AWS (Amplify, AppSync, S3), Docker, GitHub Actions, Git' },
  { grupo: 'Calidad', items: 'Vitest, Jest, Playwright, seguridad web, SEO' },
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
