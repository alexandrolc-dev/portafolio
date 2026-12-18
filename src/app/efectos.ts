import { Component, Directive, ElementRef, OnDestroy, afterNextRender, inject, input, signal } from '@angular/core';

const sinMovimiento = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Cifra que cuenta desde 0 cuando aparece en pantalla («130+», «+3», «5»…). */
@Component({
  selector: 'app-contador',
  template: `{{ texto() || valor() }}`,
  host: { class: 'tabular-nums' },
})
export class Contador implements OnDestroy {
  readonly valor = input.required<string>();
  protected readonly texto = signal('');
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor() {
    afterNextRender(() => {
      this.texto.set(this.valor());
      const m = this.valor().match(/^(\D*)(\d+)(\D*)$/);
      if (!m || sinMovimiento() || typeof IntersectionObserver === 'undefined') return;
      const [, antes, num, despues] = m;
      const fin = Number(num);
      if (this.el.nativeElement.getBoundingClientRect().top < innerHeight * 0.9) return;
      this.texto.set(`${antes}0${despues}`);
      this.observer = new IntersectionObserver((entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        this.observer?.disconnect();
        const inicio = performance.now();
        const dur = 1600;
        const paso = (ahora: number) => {
          const p = Math.min(1, (ahora - inicio) / dur);
          const suave = 1 - Math.pow(1 - p, 4);
          this.texto.set(`${antes}${Math.round(fin * suave)}${despues}`);
          if (p < 1) this.frame = requestAnimationFrame(paso);
        };
        this.frame = requestAnimationFrame(paso);
      }, { threshold: 0.6 });
      this.observer.observe(this.el.nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame?.(this.frame);
  }
}

/** Inclina el elemento en 3D siguiendo el ratón. */
@Directive({
  selector: '[appInclinar]',
  host: {
    class: 'inclinable',
    '(pointermove)': 'mover($event)',
    '(pointerleave)': 'salir()',
  },
})
export class Inclinar {
  readonly appInclinar = input<string | number>('');
  private readonly el = inject(ElementRef<HTMLElement>);

  protected mover(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || sinMovimiento()) return;
    const max = Number(this.appInclinar()) || 7;
    const r = this.el.nativeElement.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const s = this.el.nativeElement.style;
    s.setProperty('--rx', `${(-y * max).toFixed(2)}deg`);
    s.setProperty('--ry', `${(x * max).toFixed(2)}deg`);
    s.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
    s.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
    this.el.nativeElement.classList.add('inclinando');
  }

  protected salir(): void {
    const s = this.el.nativeElement.style;
    s.setProperty('--rx', '0deg');
    s.setProperty('--ry', '0deg');
    this.el.nativeElement.classList.remove('inclinando');
  }
}
