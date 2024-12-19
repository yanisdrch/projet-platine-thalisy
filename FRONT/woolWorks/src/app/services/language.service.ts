import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  constructor(private translate: TranslateService) {}

  initializeLanguage(): void {
    const browserLang = navigator.language.split('-')[0];
    const savedLanguage = localStorage.getItem('language');
    
    let languageToUse: string;
    
    if (savedLanguage) {
      languageToUse = savedLanguage;
    } else if (browserLang === 'fr') {
      languageToUse = 'fr';
    } else {
      languageToUse = 'en';
    }

    localStorage.setItem('language', languageToUse);
    this.translate.setDefaultLang('en');
    this.translate.use(languageToUse);
  }

  changeLanguage(lang: string): void {
    localStorage.setItem('language', lang);
    this.translate.use(lang);
  }

  getCurrentLanguage(): string {
    return localStorage.getItem('language') || 'en';
  }
}
