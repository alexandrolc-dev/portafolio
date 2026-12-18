import { Component, DOCUMENT, afterNextRender, computed, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PERFIL } from './contenido';
import { Formulario, ICONO_WA } from './formulario';
import { Idioma } from './idioma';
import { Visor } from './visor';

@Component({
  imports: [RouterOutlet, RouterLink, Formulario, Visor],
  selector: 'app-root',
  templateUrl: './app.html',
  host: {
    class: 'grano block',
    '(window:scroll)': 'alDesplazar()',
    '(window:pointermove)': 'moverBrillo($event)',
    '(document:keydown.escape)': 'panelAbierto.set(false)',
  },
})
export class App {
  private readonly doc = inject(DOCUMENT);
  protected readonly idioma = inject(Idioma);
  protected readonly ui = computed(() => this.idioma.t().ui);
  protected readonly perfil = PERFIL;
  protected readonly iconoWa = ICONO_WA;
  protected readonly anio = new Date().getFullYear();

  protected readonly menuAbierto = signal(false);
  /** Modo claro activo (por defecto, oscuro). El script de index.html lo aplica antes de pintar. */
  protected readonly claro = signal(false);
  /** Botón flotante de WhatsApp: aparece al bajar un poco. */
  protected readonly flotanteVisible = signal(false);
  protected readonly panelAbierto = signal(false);

  private brillo?: HTMLElement | null;
  private raf = 0;

  constructor() {
    inject(ViewportScroller).setOffset([0, 72]);
    afterNextRender(() => {
      this.claro.set(this.doc.documentElement.classList.contains('claro'));
      this.brillo = this.doc.getElementById('brillo-cursor');
      this.alDesplazar();
    });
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

  protected alDesplazar(): void {
    this.flotanteVisible.set(scrollY > 520);
  }

  /** Brillo dorado que sigue al cursor (solo con ratón). */
  protected moverBrillo(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || !this.brillo) return;
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(() => {
      this.brillo!.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
      this.brillo!.classList.add('visible');
    });
  }
}
