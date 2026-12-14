import { TestBed } from '@angular/core/testing';
import { en } from '../i18n/en';
import { es } from '../i18n/es';
import { I18nService } from './i18n';

/** Recorre ambos diccionarios y devuelve las rutas cuyas listas no tienen el mismo largo. */
function lengthMismatches(a: unknown, b: unknown, path = ''): string[] {
  if (Array.isArray(a) && Array.isArray(b)) {
    const own = a.length === b.length ? [] : [`${path} (${a.length} vs ${b.length})`];
    return own.concat(a.flatMap((item, i) => lengthMismatches(item, b[i], `${path}[${i}]`)));
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    return Object.keys(a).flatMap((k) =>
      lengthMismatches((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], `${path}.${k}`),
    );
  }
  return [];
}

describe('I18nService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('las listas en inglés tienen los mismos elementos que en español', () => {
    expect(lengthMismatches(es, en)).toEqual([]);
  });

  it('cambia el idioma, <html lang> y el título, y recuerda la elección', () => {
    const i18n = TestBed.inject(I18nService);

    i18n.set('en');
    TestBed.tick();

    expect(i18n.t().hero.ctaPrimary).toBe('Request a quote');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(en.meta.title);
    expect(localStorage.getItem('sj-lang')).toBe('en');
  });
});
