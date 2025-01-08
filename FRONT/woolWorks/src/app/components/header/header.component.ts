import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/models/User.model';
import { UserStateService } from 'src/app/services/user-state-service.service';
import { UserService } from 'src/app/services/user.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleSidenav = new EventEmitter<void>();
  isProfileOpen = false;
  user!: User;

  constructor(private router: Router, private userService: UserService, private userStateService: UserStateService) {
  }

  ngOnInit() {
    this.getUser();
    this.userStateService.user$.subscribe((updatedUser) => {
      if (updatedUser) {
        this.user = updatedUser;
      }
    });
  }

  goToHomePage() {
    this.router.navigate(['/home']);
  }

  goToProfilePage() {
    this.router.navigate(['/my-pattern']);
  }

  getUser() {
    if (Utils.getUserFromLocalStorage()) {
      this.user = Utils.getUserFromLocalStorage();
    }
    if (sessionStorage.getItem('access_token')) {
      this.userService.getCurrentUser().subscribe({
        next: (response) => {
          Utils.saveUserInLocalStorage(response);
          this.user = response;
        }
      });
    }
  }
}
