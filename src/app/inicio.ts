import { Component, DestroyRef, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from './reveal';
import { Contador, Inclinar } from './efectos';
import { Formulario, ICONO_WA } from './formulario';
import { PERFIL } from './contenido';
import { GRUPOS_LOGOS } from './logos';
import { Idioma } from './idioma';
import { Galeria } from './visor';

@Component({
  selector: 'app-inicio',
  imports: [Reveal, RouterLink, Contador, Inclinar, Formulario],
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly idioma = inject(Idioma);
  protected readonly galeria = inject(Galeria);
  protected readonly t = this.idioma.t;
  protected readonly ui = computed(() => this.t().ui);
  protected readonly perfil = PERFIL;
  protected readonly iconoWa = ICONO_WA;
  protected readonly grupos = GRUPOS_LOGOS;
  /** Las tres tecnologías principales, destacadas arriba. */
  protected readonly especialidad = ['Angular', 'NestJS', 'PostgreSQL'].map(
    (n) => GRUPOS_LOGOS.flatMap((g) => g.logos).find((l) => l.nombre === n)!,
  );
  /** Cinta animada: todas las herramientas con logo. */
  protected readonly cinta = GRUPOS_LOGOS.flatMap((g) => g.logos).filter((l) => l.path);
  /** Palabra del titular que va rotando. */
  protected readonly palabra = signal(0);

  constructor() {
    effect(() => this.idioma.seo(this.t().meta.titulo, this.t().meta.descripcion));
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const id = setInterval(() => this.palabra.update((i) => (i + 1) % this.ui().rota.length), 2800);
      destroy.onDestroy(() => clearInterval(id));
    });
  }

  /** Capturas para la tira «Por dentro» (solo de escritorio). */
  protected miniaturas(galeria: { src: string; movil?: boolean }[]) {
    return galeria.map((img, i) => ({ ...img, i })).filter((g) => !g.movil).slice(0, 4);
  }
}
