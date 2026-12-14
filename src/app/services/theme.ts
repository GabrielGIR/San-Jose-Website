import { computed, DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'sj-theme';

/**
 * Tema claro / oscuro. El tema inicial lo aplica el script de index.html antes de
 * que cargue la app (preferencia guardada o, si no hay, la del sistema); acá solo
 * se lee esa clase y se mantiene sincronizada. Los colores están en styles.css.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;

  readonly theme = signal<Theme>(this.root.classList.contains('dark') ? 'dark' : 'light');

  // en oscuro, "SERVICIOS" y "JOSÉ" se aclaran para leerse sobre fondo oscuro
  readonly logo = computed(() => (this.theme() === 'dark' ? 'san-jose-dark.svg' : 'san-jose.svg'));

  constructor() {
    effect(() => this.root.classList.toggle('dark', this.theme() === 'dark'));
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // sin almacenamiento (modo privado): el cambio vale solo para esta visita
    }
  }
}
