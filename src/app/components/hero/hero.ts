import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { hlmH1, hlmLarge } from '@spartan-ng/helm/typography';
import { I18nService } from '../../services/i18n';
import { Background } from '../background/background';

@Component({
  selector: 'app-hero',
  imports: [Background],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly hlmH1 = hlmH1;
  protected readonly hlmLarge = hlmLarge;
  protected readonly i18n = inject(I18nService);

  // videos (archivos de client/public)
  protected readonly videos = [
    '12504681_1920_1080_30fps(1).mp4',
    '13023815_1920_1080_30fps(1).mp4',
    '7476333-uhd_3840_2160_25fps(1).mp4',
  ];
  protected readonly current = signal(0);

  // con "reducir movimiento" activado el video arranca en pausa
  protected readonly paused = signal(
    typeof window !== 'undefined' &&
      !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );

  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');

  protected next(): void {
    this.current.update((i) => (i + 1) % this.videos.length);
  }

  protected select(index: number): void {
    this.current.set(index);
  }

  // cada video nuevo arranca solo si no está en pausa
  protected onLoaded(): void {
    if (!this.paused()) this.play();
  }

  protected togglePlay(): void {
    if (this.paused()) {
      this.paused.set(false);
      this.play();
    } else {
      this.paused.set(true);
      this.video().nativeElement.pause();
    }
  }

  private play(): void {
    this.video().nativeElement.play().catch(() => this.paused.set(true));
  }
}
