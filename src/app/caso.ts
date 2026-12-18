import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from './reveal';
import { Inclinar } from './efectos';
import { ICONO_WA } from './formulario';
import { wa } from './contenido';
import { Idioma } from './idioma';
import { Galeria } from './visor';

@Component({
  selector: 'app-caso',
  imports: [Reveal, RouterLink, Inclinar],
  templateUrl: './caso.html',
})
export class Caso {
  /** Viene de la ruta (/proyectos/:id o /en/projects/:id). */
  readonly id = input.required<string>();

  protected readonly idioma = inject(Idioma);
  protected readonly galeria = inject(Galeria);
  protected readonly ui = computed(() => this.idioma.t().ui);
  protected readonly iconoWa = ICONO_WA;

  private readonly lista = computed(() => this.idioma.t().destacados);
  private readonly pos = computed(() => Math.max(0, this.lista().findIndex((d) => d.id === this.id())));
  protected readonly p = computed(() => this.lista()[this.pos()]);
  protected readonly numero = computed(() => String(this.pos() + 1).padStart(2, '0'));
  protected readonly anterior = computed(() => this.lista()[(this.pos() - 1 + this.lista().length) % this.lista().length]);
  protected readonly siguiente = computed(() => this.lista()[(this.pos() + 1) % this.lista().length]);
  protected readonly principal = computed(() => Math.max(0, this.p().galeria.findIndex((g) => g.src === this.p().img)));
  protected readonly escritorio = computed(() => this.p().galeria.map((img, i) => ({ ...img, i })).filter((g) => !g.movil));
  protected readonly moviles = computed(() => this.p().galeria.map((img, i) => ({ ...img, i })).filter((g) => g.movil));
  protected readonly waCaso = computed(() => wa(this.ui().msgCaso.replace('{p}', this.p().nombre)));

  constructor() {
    effect(() => {
      const p = this.p();
      this.idioma.seo(`${p.nombre} · ${p.categoria} | Manuel Alexandro`, p.resumen);
    });
  }
}
