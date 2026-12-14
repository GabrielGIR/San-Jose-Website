import { Component, computed, inject } from '@angular/core';
import { CONTACT, whatsappLink } from '../../contact';
import { I18nService } from '../../services/i18n';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(I18nService);

  protected readonly year = new Date().getFullYear();

  protected readonly contact = CONTACT;
  protected readonly whatsappHref = computed(() => whatsappLink(this.i18n.t().whatsapp.message));

  // destinos de la columna de navegación (los textos están en i18n, en el mismo orden)
  protected readonly navHrefs = ['#inicio', '#servicios', '#quienes-somos', '#casos'];
}
