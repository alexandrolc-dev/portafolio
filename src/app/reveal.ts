import { Directive, ElementRef, PLATFORM_ID, afterNextRender, inject, input, OnDestroy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/** Hace aparecer el elemento con un leve desplazamiento cuando entra en pantalla. */
@Directive({ selector: '[appReveal]' })
export class Reveal implements OnDestroy {
  readonly revealDelay = input(0);
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    afterNextRender(() => {
      const el: HTMLElement = this.el.nativeElement;
      if (typeof IntersectionObserver === 'undefined') return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return; // ya visible: no animar
      el.classList.add('reveal-pending');
      el.style.transitionDelay = `${this.revealDelay()}ms`;
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            el.classList.add('reveal-in');
            el.classList.remove('reveal-pending');
            this.observer?.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      this.observer.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
