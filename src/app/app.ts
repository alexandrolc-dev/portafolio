import { Component, signal } from '@angular/core';
import { Reveal } from './reveal';
import { CIFRAS, DESTACADOS, EXPERIENCIA, OTROS, PERFIL, PROCESO, SERVICIOS, STACK, TECNOLOGIAS } from './data';

@Component({
  imports: [Reveal],
  selector: 'app-root',
  templateUrl: './app.html',
  host: { class: 'grano block' },
})
export class App {
  protected readonly perfil = PERFIL;
  protected readonly cifras = CIFRAS;
  protected readonly destacados = DESTACADOS;
  protected readonly otros = OTROS;
  protected readonly servicios = SERVICIOS;
  protected readonly tecnologias = TECNOLOGIAS;
  protected readonly stack = STACK;
  protected readonly experiencia = EXPERIENCIA;
  protected readonly proceso = PROCESO;
  protected readonly anio = new Date().getFullYear();

  protected readonly menuAbierto = signal(false);

  protected readonly enlaces = [
    { href: '#proyectos', texto: 'Proyectos' },
    { href: '#servicios', texto: 'Servicios' },
    { href: '#experiencia', texto: 'Experiencia' },
    { href: '#proceso', texto: 'Cómo trabajo' },
  ];
}
