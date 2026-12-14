import { computed, DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';
import { en } from '../i18n/en';
import { es, Translation } from '../i18n/es';

export type Lang = 'es' | 'en';

const STORAGE_KEY = 'sj-lang';
const DICTIONARIES: Record<Lang, Translation> = { es, en };

/**
 * Idioma de la página. Los textos están en src/app/i18n (es.ts / en.ts); los
 * componentes leen `t()` y se actualizan solos al cambiar de idioma.
 * Idioma inicial: el elegido antes por el usuario o, si no hay, el del navegador
 * (inglés si el navegador está en inglés, español en cualquier otro caso).
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly doc = inject(DOCUMENT);

  readonly langs: readonly Lang[] = ['es', 'en'];
  readonly lang = signal<Lang>(initialLang());
  readonly t = computed(() => DICTIONARIES[this.lang()]);

  constructor() {
    // <html lang>, título y descripción siguen al idioma (lectores de pantalla, buscadores)
    effect(() => {
      const t = this.t();
      this.doc.documentElement.lang = this.lang();
      this.doc.title = t.meta.title;
      this.doc.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    });
  }

  set(lang: Lang): void {
    this.lang.set(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // sin almacenamiento (modo privado): el cambio vale solo para esta visita
    }
  }
}

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // sin acceso al almacenamiento: se usa el idioma del navegador
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('en')
    ? 'en'
    : 'es';
}
