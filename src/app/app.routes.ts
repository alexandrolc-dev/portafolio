import { Routes } from '@angular/router';
import { Inicio } from './inicio';
import { Caso } from './caso';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'proyectos/:id', component: Caso },
  { path: 'en', component: Inicio },
  { path: 'en/projects/:id', component: Caso },
  { path: '**', redirectTo: '' },
];
