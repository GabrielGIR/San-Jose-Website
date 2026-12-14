import { afterNextRender, Component, inject, signal } from '@angular/core';
import { HlmButton } from '@spartan-ng/helm/button';
import { I18nService } from '../../services/i18n';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-header',
  imports: [HlmButton],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: {
    '(document:keydown.escape)': 'close()',
    '(window:scroll)': 'onScroll()',
  },
})
export class Header {
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(I18nService);

  // destinos de los links (los textos están en i18n, en el mismo orden)
  protected readonly hrefs = ['#inicio', '#servicios', '#quienes-somos', '#casos'];

  // menú desplegable (solo se usa en móvil)
  protected readonly open = signal(false);

  protected readonly scrolled = signal(false);

  constructor() {
    // page may load already scrolled (anchor or restored position) without a scroll event
    afterNextRender(() => this.onScroll());
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  protected toggle(): void {
    this.open.update((o) => !o);
  }

  protected close(): void {
    this.open.set(false);
  }
}
