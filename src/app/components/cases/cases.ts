import { Component, computed, inject, signal } from '@angular/core';
import { hlmH2 } from '@spartan-ng/helm/typography';
import { I18nService } from '../../services/i18n';
import { Detail, DetailDialog } from '../../shared/detail-dialog/detail-dialog';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-cases',
  imports: [Reveal, DetailDialog],
  templateUrl: './cases.html',
  styleUrl: './cases.css',
})
export class Cases {
  protected readonly hlmH2 = hlmH2;
  protected readonly i18n = inject(I18nService);

  // photos in public/casos, same order as the i18n texts (cases.items)
  private readonly photos = [
    {
      cover: 'casos/subestacion.jpg',
      gallery: ['casos/subestacion-bandejas.jpg', 'casos/subestacion-transformador.jpg', 'casos/subestacion-celdas.jpg'],
    },
    { cover: 'casos/puesta-tierra.jpg', gallery: ['casos/puesta-tierra-cable.jpg'] },
    { cover: 'casos/jabalinas.jpg', gallery: ['casos/jabalinas-pozo.jpg', 'casos/jabalinas-medicion.jpg'] },
    { cover: 'casos/tablero-potencia.jpg', gallery: [] },
    { cover: 'casos/capacitacion-litio.jpg', gallery: [] },
    { cover: 'casos/provision-personal.jpg', gallery: [] },
  ];

  protected readonly cases = computed(() =>
    this.i18n.t().cases.items.map((item, i) => ({ ...item, image: this.photos[i].cover })),
  );

  // case shown in the detail dialog (null = closed)
  private readonly selected = signal<number | null>(null);
  protected readonly detail = computed<Detail | null>(() => {
    const i = this.selected();
    if (i === null) return null;
    const t = this.i18n.t();
    const c = t.cases.items[i];
    const photos = this.photos[i];
    return {
      eyebrow: c.industry,
      title: c.title,
      meta: [
        { label: t.cases.industryLabel, value: c.industry },
        { label: t.cases.durationLabel, value: c.duration },
      ],
      image: { src: photos.cover, alt: c.alt },
      paragraphs: c.description,
      gallery: photos.gallery.map((src, n) => ({ src, alt: t.detail.photo(c.title, n + 2) })),
    };
  });

  protected open(index: number): void {
    this.selected.set(index);
  }

  protected close(): void {
    this.selected.set(null);
  }

  // background flow lines: spread out at the sides and converge towards the center
  protected readonly flowLines = Array.from({ length: 11 }, (_, i) => {
    const t = i - 5;
    const y0 = 320 + t * 52;
    const y1 = 300 + t * 46;
    return {
      d: `M-20 ${y0} C 420 ${y0 - t * 30 + 70}, 980 ${y1 - t * 34 - 90}, 1460 ${y1}`,
      opacity: 0.1 + (1 - Math.abs(t) / 5) * 0.22,
    };
  });
}
