import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleSidenav = new EventEmitter<void>();
  isProfileOpen = false;

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event.constructor.name === "NavigationEnd") {
        this.isProfileOpen = this.router.url === '/profile';
      }
    });
  }

  goToHomePage() {
    this.router.navigate(['/home']);
  }

  goToProfilePage() {
    this.router.navigate(['/profile']);
  }
}
