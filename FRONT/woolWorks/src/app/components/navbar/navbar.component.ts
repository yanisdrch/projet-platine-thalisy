import { Component, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class NavbarComponent {

  isOpen = false;
  routes = [
    { name: 'navbar.home', icon: 'home', route: '/home' },
    { name: 'navbar.generator', icon: 'build', route: '/generator-clothing-type' },
    { name: 'navbar.shared', icon: 'search', route: '/shared' },
    { name: 'navbar.add.pattern', icon: 'add', route: '/add-pattern' },
    { name: 'navbar.myPattern', icon: 'checkroom', route: '/my-pattern' },
    { name: 'navbar.settings', icon: 'settings', route: '/profile' }
  ];

  constructor(private router: Router, private authService: AuthService) { }
  
  goToPage(page: string) {
    this.router.navigateByUrl(page);
    this.isOpen = false;
  }

  openToggle() {
    this.isOpen = !this.isOpen;
  }

  disconnect() {
    this.authService.disconnect();
    this.router.navigateByUrl('/login');
  }
}
