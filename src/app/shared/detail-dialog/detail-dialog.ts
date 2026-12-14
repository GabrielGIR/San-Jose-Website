import { Component, computed, effect, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { WHATSAPP_ICON, whatsappLink } from '../../contact';
import { I18nService } from '../../services/i18n';

/** Content of the detail dialog, shared by services and success cases. */
export interface Detail {
  eyebrow?: string;
  title: string;
  meta?: { label: string; value: string }[];
  image?: { src: string; alt: string };
  paragraphs?: string[];
  items?: { title: string; text: string }[];
  lists?: { title: string; items: string[] }[];
  gallery?: { src: string; alt: string }[];
}

const CLOSE_MS = 150; // keep in sync with --modal-close-dur in detail-dialog.css

/**
 * Native <dialog> (focus trap, Esc, inert page, focus returns to the trigger).
 * Opens when `detail` is set; emits `closed` once it has closed so the parent can clear it.
 */
@Component({
  selector: 'app-detail-dialog',
  templateUrl: './detail-dialog.html',
  styleUrl: './detail-dialog.css',
})
export class DetailDialog {
  readonly detail = input<Detail | null>(null);
  readonly closed = output<void>();

  protected readonly i18n = inject(I18nService);
  protected readonly icon = WHATSAPP_ICON;
  protected readonly closing = signal(false);
  protected readonly whatsappHref = computed(() =>
    whatsappLink(this.i18n.t().detail.whatsappMessage(this.detail()?.title ?? '')),
  );

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      if (!this.detail() || el.open) return;
      // jsdom (tests) has no showModal
      if (typeof el.showModal === 'function') el.showModal();
      else el.setAttribute('open', '');
    });
  }

  /** Plays the close transition, then closes the dialog. */
  protected requestClose(): void {
    if (this.closing()) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    this.closing.set(true);
    setTimeout(() => {
      const el = this.dialog().nativeElement;
      if (typeof el.close === 'function') el.close();
      else {
        el.removeAttribute('open');
        this.onClosed();
      }
    }, reduce ? 0 : CLOSE_MS);
  }

  // Esc: animate instead of the instant native close
  protected onCancel(event: Event): void {
    event.preventDefault();
    this.requestClose();
  }

  // clicks on the ::backdrop target the <dialog> itself (the sheet fills the rest)
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.requestClose();
  }

  protected onClosed(): void {
    this.closing.set(false);
    this.closed.emit();
  }
}
