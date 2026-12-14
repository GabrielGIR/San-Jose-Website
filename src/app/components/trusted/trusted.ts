import { Component, inject, signal } from '@angular/core';
import { I18nService } from '../../services/i18n';

@Component({
  selector: 'app-trusted',
  templateUrl: './trusted.html',
  styleUrl: './trusted.css',
})
export class Trusted {
  protected readonly i18n = inject(I18nService);

  // el desplazamiento se puede pausar (contenido en movimiento, WCAG 2.2.2)
  protected readonly paused = signal(false);

  protected readonly logos = [
    { name: 'YMAD', style: 'ymad' },
    { name: 'Mansfield', style: 'mansfield' },
    { name: 'Imanta Jujuy', style: 'imanta' },
    { name: 'Sales de Jujuy', style: 'sales' },
  ];

  // con pocos nombres hay que repetirlos para que cada grupo sea más ancho que la
  // pantalla y el loop no deje huecos (sube o baja el 4 según cuántos tengas)
  protected readonly marqueeLogos = Array.from({ length: 4 }, () => this.logos).flat();
}
