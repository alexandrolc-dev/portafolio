import { Component, DOCUMENT, ElementRef, Injectable, computed, effect, inject, signal, viewChild } from '@angular/core';
import { Imagen } from './contenido';
import { Idioma } from './idioma';

/** Galería a pantalla completa: cualquier componente la abre con una lista de imágenes. */
@Injectable({ providedIn: 'root' })
export class Galeria {
  readonly imagenes = signal<Imagen[]>([]);
  readonly indice = signal(0);
  readonly abierta = computed(() => this.imagenes().length > 0);
  readonly actual = computed(() => this.imagenes()[this.indice()]);

  abrir(imagenes: Imagen[], indice = 0): void {
    this.imagenes.set(imagenes);
    this.indice.set(indice);
  }
  cerrar(): void {
    this.imagenes.set([]);
  }
  mover(paso: number): void {
    const n = this.imagenes().length;
    if (n) this.indice.update((i) => (i + paso + n) % n);
  }
}

@Component({
  selector: 'app-visor',
  host: { '(document:keydown)': 'tecla($event)' },
  template: `
    @if (g.abierta()) {
      <div class="visor fixed inset-0 z-[70] flex flex-col bg-black/90 backdrop-blur-md" role="dialog" aria-modal="true"
           [attr.aria-label]="g.actual()?.alt" (click)="g.cerrar()">
        <div class="flex items-center justify-between gap-4 px-5 py-4 text-sm text-white/70 [@media(max-height:520px)]:py-2">
          <span class="tabular-nums">{{ g.indice() + 1 }} {{ t().de }} {{ g.imagenes().length }}</span>
          <button #cerrar type="button" (click)="g.cerrar()" [attr.aria-label]="t().cerrar"
                  class="grid size-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-white/40 hover:bg-white/10">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
        <figure class="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" (click)="$event.stopPropagation()">
          @for (img of [g.actual()]; track img.src) {
            <img [src]="img.src" [alt]="img.alt" class="visor-img max-h-full max-w-full rounded-xl object-contain shadow-2xl shadow-black"
                 [class.max-w-[min(100%,420px)]]="img.movil" />
          }
          @if (g.imagenes().length > 1) {
            <button type="button" (click)="g.mover(-1)" [attr.aria-label]="t().antImagen"
                    class="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white transition hover:bg-white/15 sm:left-5">
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
            </button>
            <button type="button" (click)="g.mover(1)" [attr.aria-label]="t().sigImagen"
                    class="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white transition hover:bg-white/15 sm:right-5">
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
            </button>
          }
        </figure>
        <figcaption class="px-5 pt-4 pb-4 text-center text-sm text-white/80 [@media(max-height:520px)]:pt-2" (click)="$event.stopPropagation()">{{ g.actual()?.alt }}</figcaption>
        @if (g.imagenes().length > 1) {
          <div class="flex justify-center gap-2 overflow-x-auto px-5 pt-4 pb-5 [@media(max-height:520px)]:hidden" (click)="$event.stopPropagation()">
            @for (img of g.imagenes(); track img.src; let i = $index) {
              <button type="button" (click)="g.indice.set(i)" [attr.aria-label]="img.alt" [attr.aria-current]="i === g.indice()"
                      class="h-14 shrink-0 overflow-hidden rounded-lg border-2 transition"
                      [class]="i === g.indice() ? 'border-[#d6b27a] opacity-100' : 'border-transparent opacity-50 hover:opacity-90'"
                      [class.w-7]="img.movil" [class.w-24]="!img.movil">
                <img [src]="img.src" alt="" class="size-full object-cover object-top" loading="lazy" />
              </button>
            }
          </div>
        }
      </div>
    }
  `,
})
export class Visor {
  protected readonly g = inject(Galeria);
  private readonly idioma = inject(Idioma);
  protected readonly t = computed(() => this.idioma.t().ui);
  private readonly doc = inject(DOCUMENT);
  private readonly botonCerrar = viewChild<ElementRef<HTMLButtonElement>>('cerrar');
  private foco: Element | null = null;

  constructor() {
    effect(() => {
      const abierta = this.g.abierta();
      this.doc.documentElement.style.overflow = abierta ? 'hidden' : '';
      if (abierta) {
        this.foco ??= this.doc.activeElement;
        queueMicrotask(() => this.botonCerrar()?.nativeElement.focus());
      } else if (this.foco) {
        (this.foco as HTMLElement).focus?.();
        this.foco = null;
      }
    });
  }

  protected tecla(e: KeyboardEvent): void {
    if (!this.g.abierta()) return;
    if (e.key === 'Escape') this.g.cerrar();
    else if (e.key === 'ArrowRight') this.g.mover(1);
    else if (e.key === 'ArrowLeft') this.g.mover(-1);
  }
}
