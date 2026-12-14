import { Component, inject } from '@angular/core';
import { hlmH2 } from '@spartan-ng/helm/typography';
import { I18nService } from '../../services/i18n';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly hlmH2 = hlmH2;

  protected readonly i18n = inject(I18nService);
}
