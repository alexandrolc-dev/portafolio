import { RenderMode, ServerRoute } from '@angular/ssr';
import { IDS_CASOS } from './contenido';

const casos = async () => IDS_CASOS.map((id) => ({ id }));

export const serverRoutes: ServerRoute[] = [
  { path: 'proyectos/:id', renderMode: RenderMode.Prerender, getPrerenderParams: casos },
  { path: 'en/projects/:id', renderMode: RenderMode.Prerender, getPrerenderParams: casos },
  { path: '**', renderMode: RenderMode.Prerender },
];
