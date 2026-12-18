import { Component, DOCUMENT, afterNextRender, inject, signal } from '@angular/core';
import { Reveal } from './reveal';
import { CIFRAS, DESTACADOS, EXPERIENCIA, HERRAMIENTAS_INFO, OTROS, PERFIL, PROCESO, SERVICIOS } from './data';
import { GRUPOS_LOGOS } from './logos';

@Component({
  imports: [Reveal],
  selector: 'app-root',
  templateUrl: './app.html',
  host: { class: 'grano block' },
})
export class App {
  private readonly doc = inject(DOCUMENT);

  protected readonly perfil = PERFIL;
  protected readonly cifras = CIFRAS;
  protected readonly destacados = DESTACADOS;
  protected readonly otros = OTROS;
  protected readonly servicios = SERVICIOS;
  protected readonly experiencia = EXPERIENCIA;
  protected readonly proceso = PROCESO;
  protected readonly grupos = GRUPOS_LOGOS;
  protected readonly info = HERRAMIENTAS_INFO;
  /** Las tres tecnologías principales, destacadas arriba. */
  protected readonly especialidad = ['Angular', 'NestJS', 'PostgreSQL'].map(
    (n) => GRUPOS_LOGOS.flatMap((g) => g.logos).find((l) => l.nombre === n)!,
  );
  /** Cinta animada: todas las herramientas con logo. */
  protected readonly cinta = GRUPOS_LOGOS.flatMap((g) => g.logos).filter((l) => l.path);
  protected readonly anio = new Date().getFullYear();

  protected readonly menuAbierto = signal(false);
  /** Modo claro activo (por defecto, oscuro). El script de index.html lo aplica antes de pintar. */
  protected readonly claro = signal(false);

  protected readonly enlaces = [
    { href: '#proyectos', texto: 'Proyectos' },
    { href: '#servicios', texto: 'Servicios' },
    { href: '#herramientas', texto: 'Herramientas' },
    { href: '#experiencia', texto: 'Experiencia' },
    { href: '#proceso', texto: 'Cómo trabajo' },
  ];

  constructor() {
    afterNextRender(() => this.claro.set(this.doc.documentElement.classList.contains('claro')));
  }

  protected cambiarTema(): void {
    const claro = !this.claro();
    this.claro.set(claro);
    this.doc.documentElement.classList.toggle('claro', claro);
    try {
      localStorage.setItem('tema', claro ? 'claro' : 'oscuro');
    } catch {
      /* navegación privada: no se recuerda */
    }
  }
}
