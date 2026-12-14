import { Component, computed, inject, signal } from '@angular/core';
import { hlmH2, hlmH3, hlmP } from '@spartan-ng/helm/typography';
import { I18nService } from '../../services/i18n';
import { Detail, DetailDialog } from '../../shared/detail-dialog/detail-dialog';

@Component({
  selector: 'app-services',
  imports: [DetailDialog],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  protected readonly hlmH2 = hlmH2;
  protected readonly hlmH3 = hlmH3;
  protected readonly hlmP = hlmP;

  protected readonly i18n = inject(I18nService);

  // images in public/servicios, same order as the i18n texts (services.items)
  private readonly images = [
    'servicios/ingenieria.jpg',
    'servicios/montajes.jpg',
    'servicios/tableros.jpg',
    'servicios/mediciones.jpg',
    'servicios/personal.jpg',
    'servicios/capacitaciones.jpg',
  ];

  protected readonly t = computed(() => this.i18n.t().services);
  protected readonly services = computed(() =>
    this.t().items.map((item, i) => ({ ...item, image: this.images[i] })),
  );

  // service shown in the detail dialog (null = closed)
  private readonly selected = signal<number | null>(null);
  protected readonly detail = computed<Detail | null>(() => {
    const i = this.selected();
    if (i === null) return null;
    const s = this.t().items[i];
    return {
      title: s.title,
      paragraphs: s.intro ?? [s.text],
      items: s.items,
      lists: s.lists,
    };
  });

  protected open(index: number): void {
    this.selected.set(index);
  }

  protected close(): void {
    this.selected.set(null);
  }

  // anillos decorativos: posición y sentido de giro de los anillos de puntos
  protected readonly rings = [
    { position: 'left', reverse: false },
    { position: 'right-top', reverse: true },
    { position: 'right-bottom', reverse: false },
  ];
}
