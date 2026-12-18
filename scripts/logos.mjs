// Genera src/app/logos.ts con los logos de simple-icons que usa el portafolio.
// Uso: npm run logos
import * as si from 'simple-icons';
import { writeFileSync } from 'node:fs';

const GRUPOS = {
  Frontend: [['Angular', 'angular'], ['React', 'react'], ['Vue.js', 'vuedotjs'], ['TypeScript', 'typescript'], ['Tailwind CSS', 'tailwindcss'], ['Vite', 'vite'], ['HTML5', 'html5'], ['Sass', 'sass']],
  Backend: [['NestJS', 'nestjs'], ['Node.js', 'nodedotjs'], ['Express', 'express'], ['Socket.IO', 'socketdotio'], ['GraphQL', 'graphql'], ['Drizzle', 'drizzle'], ['Zod', 'zod'], ['JWT', 'jsonwebtokens']],
  'Bases de datos': [['PostgreSQL', 'postgresql'], ['SQLite', 'sqlite'], ['DynamoDB', 'amazondynamodb'], ['Elasticsearch', 'elasticsearch'], ['Neon', 'neon']],
  'Nube y DevOps': [['Vercel', 'vercel'], ['AWS Amplify', 'awsamplify'], ['Docker', 'docker'], ['GitHub Actions', 'githubactions'], ['Git', 'git'], ['GitHub', 'github']],
  'Calidad y diseño': [['Vitest', 'vitest'], ['Jest', 'jest'], ['Playwright', 'playwright'], ['Grafana', 'grafana'], ['Postman', 'postman'], ['Figma', 'figma']],
};

// Colores que se prefieren al oficial de simple-icons (Angular: su rojo clásico, más reconocible).
const COLOR = { angular: '#DD0031' };

const SIN_LOGO = { amazondynamodb: ['DDB', '#4053D6'], awsamplify: ['AWS', '#FF9900'], playwright: ['PW', '#2EAD33'] };

const porSlug = new Map(Object.values(si).filter((i) => i && i.slug).map((i) => [i.slug, i]));
const luz = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const salida = [];
const faltan = [];
for (const [grupo, items] of Object.entries(GRUPOS)) {
  const logos = [];
  for (const [nombre, slug] of items) {
    const i = porSlug.get(slug);
    if (!i) {
      // Marcas que simple-icons ya no publica: se muestran con sus siglas y su color.
      const [sigla, color] = SIN_LOGO[slug] ?? [nombre.slice(0, 2), ''];
      faltan.push(slug);
      logos.push({ nombre, path: '', color, sigla });
      continue;
    }
    const l = luz(i.hex);
    // Colores muy oscuros o muy claros no se ven en uno de los modos: se usa el color del texto.
    logos.push({ nombre, path: i.path, color: COLOR[slug] ?? (l < 0.04 || l > 0.85 ? '' : '#' + i.hex) });
  }
  salida.push({ grupo, logos });
}

writeFileSync(
  new URL('../src/app/logos.ts', import.meta.url),
  '// Generado por scripts/logos.mjs (logos de simple-icons, CC0). No editar a mano.\n' +
    'export interface Logo { nombre: string; path: string; color: string; sigla?: string }\n' +
    'export const GRUPOS_LOGOS: { grupo: string; logos: Logo[] }[] = ' + JSON.stringify(salida, null, 2) + ';\n',
);
console.log('logos.ts generado.', faltan.length ? 'Sin logo: ' + faltan.join(', ') : 'Todos encontrados.');
