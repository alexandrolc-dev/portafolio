import { Component, computed, inject, input, output, signal } from '@angular/core';
import { wa } from './contenido';
import { Idioma } from './idioma';

/** Formulario rápido: arma el mensaje y abre WhatsApp. No guarda nada. */
@Component({
  selector: 'app-formulario',
  template: `
    <form (submit)="enviar($event)" class="text-left">
      @if (titulo()) {
        <h3 class="font-display text-3xl leading-tight">{{ t().formTitulo }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-mute">{{ t().formSub }}</p>
      }

      <label class="mt-6 block">
        <span class="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{{ t().formNombre }}</span>
        <input type="text" name="nombre" autocomplete="name" [placeholder]="t().formNombrePh" maxlength="60"
               [value]="nombre()" (input)="nombre.set($any($event.target).value)"
               class="mt-2 w-full rounded-xl border border-line bg-fg/[0.03] px-4 py-3 text-ivory placeholder:text-mute/60 outline-none transition focus:border-gold/70 focus:bg-fg/[0.05]" />
      </label>

      <fieldset class="mt-5">
        <legend class="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{{ t().formTipo }}</legend>
        <div class="mt-2 flex flex-wrap gap-2">
          @for (op of t().formTipos; track op; let i = $index) {
            <button type="button" (click)="tipo.set(i)" [attr.aria-pressed]="tipo() === i"
                    class="rounded-full border px-4 py-2 text-sm transition"
                    [class]="tipo() === i ? 'border-gold bg-gold text-noir font-semibold' : 'border-line text-mute hover:border-gold/50 hover:text-ivory'">{{ op }}</button>
          }
        </div>
      </fieldset>

      <fieldset class="mt-5">
        <legend class="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{{ t().formPlazo }}</legend>
        <div class="mt-2 flex flex-wrap gap-2">
          @for (op of t().formPlazos; track op; let i = $index) {
            <button type="button" (click)="plazo.set(i)" [attr.aria-pressed]="plazo() === i"
                    class="rounded-full border px-4 py-2 text-sm transition"
                    [class]="plazo() === i ? 'border-gold/80 bg-gold/15 text-gold-2 font-semibold' : 'border-line text-mute hover:border-gold/50 hover:text-ivory'">{{ op }}</button>
          }
        </div>
      </fieldset>

      <label class="mt-5 block">
        <span class="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{{ t().formMensaje }}</span>
        <textarea name="mensaje" rows="3" maxlength="600" [placeholder]="t().formMensajePh"
                  [value]="mensaje()" (input)="mensaje.set($any($event.target).value)"
                  class="mt-2 w-full resize-none rounded-xl border border-line bg-fg/[0.03] px-4 py-3 text-ivory placeholder:text-mute/60 outline-none transition focus:border-gold/70 focus:bg-fg/[0.05]"></textarea>
      </label>

      <button type="submit"
              class="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-[#06230f] shadow-[0_12px_40px_-12px_#25D366] transition hover:-translate-y-0.5 hover:brightness-105">
        <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true"><path [attr.d]="icono"/></svg>
        {{ t().formEnviar }}
      </button>
      <p class="mt-3 text-center text-xs leading-relaxed text-mute/80">{{ t().formNota }}</p>
    </form>
  `,
})
export class Formulario {
  readonly titulo = input(true);
  readonly enviado = output<void>();
  private readonly idioma = inject(Idioma);
  protected readonly t = computed(() => this.idioma.t().ui);
  protected readonly nombre = signal('');
  protected readonly tipo = signal(0);
  protected readonly plazo = signal(0);
  protected readonly mensaje = signal('');
  protected readonly icono = ICONO_WA;

  protected enviar(e: Event): void {
    e.preventDefault();
    const t = this.t();
    const nombre = this.nombre().trim();
    const lineas = [
      nombre ? `${t.msgHola} ${nombre}.` : t.msgHolaSin,
      `${t.msgNecesito} ${t.formTipos[this.tipo()]}.`,
      `${t.msgPlazo} ${t.formPlazos[this.plazo()]}.`,
    ];
    const extra = this.mensaje().trim();
    if (extra) lineas.push('', extra);
    window.open(wa(lineas.join('\n')), '_blank', 'noopener');
    this.enviado.emit();
  }
}

export const ICONO_WA =
  'M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.8 13.8 0 0 0 5.3 4.7c2 .8 2.7.9 3.7.8a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7a11.8 11.8 0 0 0 5.6 1.4 11.8 11.8 0 0 0 8.3-20.1Z';
