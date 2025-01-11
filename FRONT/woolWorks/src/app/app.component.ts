import { Component, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from './services/language.service';
import { FaviconService } from './services/favicon.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AppComponent {
  title = 'Thalisy';

  constructor(
    private languageService: LanguageService,
    private router: Router,
    private faviconService: FaviconService
  ) {
    this.languageService.initializeLanguage();
    this.faviconService.listenToThemeChanges();
  }

  isLogin(): boolean {
    return !this.router.url.includes('/login') &&
      !this.router.url.includes('/forgot-password') &&
      !this.router.url.includes('/reset-password');
  }
}
