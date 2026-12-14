import { Component, computed, inject } from '@angular/core';
import { WHATSAPP_ICON, whatsappLink } from '../../contact';
import { I18nService } from '../../services/i18n';

/** Floating WhatsApp chat button. */
@Component({
  selector: 'app-whatsapp',
  templateUrl: './whatsapp.html',
  styleUrl: './whatsapp.css',
})
export class Whatsapp {
  protected readonly i18n = inject(I18nService);
  protected readonly icon = WHATSAPP_ICON;
  protected readonly href = computed(() => whatsappLink(this.i18n.t().whatsapp.message));
}
