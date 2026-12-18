import { DOCUMENT, Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { CONTENIDO, Lengua, PERFIL, wa } from './contenido';

/** Idioma actual (sale de la URL: /en… es inglés) y ayudas para enlaces y SEO. */
@Injectable({ providedIn: 'root' })
export class Idioma {
  private readonly router = inject(Router);
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly actual = computed<Lengua>(() => (/^\/en(?=$|[/?#])/.test(this.url()) ? 'en' : 'es'));
  readonly t = computed(() => CONTENIDO[this.actual()]);
  readonly inicio = computed(() => (this.actual() === 'en' ? '/en' : '/'));
  readonly waUrl = computed(() => wa(this.t().mensajeWa));

  caso(id: string, lengua: Lengua = this.actual()): string {
    return lengua === 'en' ? `/en/projects/${id}` : `/proyectos/${id}`;
  }

  /** La misma página en el otro idioma. */
  readonly alterna = computed(() => this.equivalente(this.url(), this.actual() === 'en' ? 'es' : 'en'));

  private equivalente(url: string, a: Lengua): string {
    const ruta = url.split(/[?#]/)[0];
    const caso = ruta.match(/^\/(?:en\/projects|proyectos)\/([^/]+)/);
    if (caso) return this.caso(caso[1], a);
    return a === 'en' ? '/en' : '/';
  }

  /** Título, descripción, idioma y enlaces canónicos de la página. */
  seo(titulo: string, descripcion: string): void {
    const ruta = this.url().split(/[?#]/)[0];
    const url = PERFIL.web + (ruta === '/' ? '/' : ruta);
    this.title.setTitle(titulo);
    this.meta.updateTag({ name: 'description', content: descripcion });
    this.meta.updateTag({ property: 'og:title', content: titulo });
    this.meta.updateTag({ property: 'og:description', content: descripcion });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: this.actual() === 'en' ? 'en_US' : 'es_ES' });
    this.meta.updateTag({ name: 'twitter:title', content: titulo });
    this.meta.updateTag({ name: 'twitter:description', content: descripcion });
    this.doc.documentElement.lang = this.actual();
    this.enlace('canonical', url);
    const es = PERFIL.web + this.equivalente(ruta, 'es').replace(/^\/$/, '/');
    const en = PERFIL.web + this.equivalente(ruta, 'en');
    this.enlace('alternate', es, 'es');
    this.enlace('alternate', en, 'en');
    this.enlace('alternate', es, 'x-default');
  }

  private enlace(rel: string, href: string, hreflang?: string): void {
    const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
    let el = this.doc.head.querySelector<HTMLLinkElement>(sel);
    if (!el) {
      el = this.doc.createElement('link');
      el.rel = rel;
      if (hreflang) el.hreflang = hreflang;
      this.doc.head.appendChild(el);
    }
    el.href = href;
  }
}
