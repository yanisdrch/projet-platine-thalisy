import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FaviconService {
  private lightIcon = 'assets/image/logo/light-icon.png';
  private darkIcon = 'assets/image/logo/dark-icon.png';

  constructor() {
    this.updateFavicon();
    this.listenToThemeChanges();    
  }

  private updateFavicon(): void {
    const favicon = document.getElementById('favicon') as HTMLLinkElement;
    if (!favicon) return;
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    favicon.href = isDarkMode ? this.lightIcon : this.darkIcon;
  }

  private listenToThemeChanges(): void {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {      
      this.updateFavicon();
    });
  }
}
