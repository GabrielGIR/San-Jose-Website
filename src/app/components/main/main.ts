import { Component, inject } from '@angular/core';
import { I18nService } from '../../services/i18n';
import { Header } from '../header/header';
import { Hero } from '../hero/hero';
import { Services } from '../services/services';
import { Trusted } from '../trusted/trusted';
import { About } from '../about/about';
import { Cases } from '../cases/cases';
import { Footer } from '../footer/footer';
import { Whatsapp } from '../whatsapp/whatsapp';

/** Página principal: solo compone las secciones (cada una tiene su componente). */
@Component({
  selector: 'app-main',
  imports: [Header, Hero, Services, Trusted, About, Cases, Footer, Whatsapp],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  protected readonly i18n = inject(I18nService);
}
