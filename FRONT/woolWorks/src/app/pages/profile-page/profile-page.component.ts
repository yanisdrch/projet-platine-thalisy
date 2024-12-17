import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {  TranslateService } from '@ngx-translate/core';
import { UserService } from 'src/app/services/user.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { User } from 'src/app/models/User.model';
import { UpdateRequest } from 'src/app/models/UpdateRequest.model';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ProfilePageComponent implements OnInit {
  selectedCategory: string = 'information';
  username: string = '';
  email: string = '';
  currentPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  isEditingUsername: boolean = false;
  tempUsername: string = '';
  currentLanguage: string = 'fr';

  constructor(
    private userService: UserService,
    private snackBarService: SnackBarService,
    private translateService: TranslateService
  ) {}

  ngOnInit() {
    this.loadUserInfo();
    this.currentLanguage = localStorage.getItem('language') || 'fr';
  }

  private loadUserInfo() {
    this.userService.getCurrentUser().subscribe({
      next: (response: User) => {
        this.username = response.username;
        this.email = response.email;
      },
      error: (error) => {
        this.snackBarService.openSnackBarError('error.default');
      }
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  isSelected(category: string): boolean {
    return this.selectedCategory === category;
  }

  toggleUsernameEdit() {
    if (!this.isEditingUsername) {
      this.tempUsername = this.username;
    }
    this.isEditingUsername = !this.isEditingUsername;
  }

  updateUsername() {
    if (this.tempUsername.trim() === '') {
      this.snackBarService.openSnackBarError('error.empty');
      return;
    }

    this.userService.updateUser({ username: this.tempUsername, password: this.currentPassword }).subscribe({
      next: (response) => {
        this.username = this.tempUsername;
        this.isEditingUsername = false;
        this.snackBarService.openSnackBarSuccess('success.update.username');
      },
      error: (error) => {
        this.snackBarService.openSnackBarError('error.update.username');
      }
    });
  }

  cancelEdit() {
    this.isEditingUsername = false;
    this.tempUsername = this.username;
  }

  private validatePasswordUpdate(): boolean {
    if (!this.newPassword || !this.confirmPassword) {
      this.snackBarService.openSnackBarError('error.empty');
      return false;
    }
    if (this.newPassword !== this.confirmPassword) {    
      this.snackBarService.openSnackBarError('error.password');
      return false;
    }
    return true;
  }

  updatePassword() {
    if (!this.validatePasswordUpdate()) {
      return;
    }

    const updateRequest: UpdateRequest = {
      password: this.newPassword
    };

    this.userService.updateUser(updateRequest).subscribe({
      next: (_response) => {
        this.snackBarService.openSnackBarSuccess('success.change.password');
        this.resetPasswordFields();
      },
      error: (error) => {
        if (error === 'error.user.unauthorized') {
          this.snackBarService.openSnackBarError('error.login.401');
        } else {
          this.snackBarService.openSnackBarError('error.change.password');
        }
      }
    });
  }

  private resetPasswordFields() {
    this.newPassword = '';
    this.confirmPassword = '';
  }

  changeLanguage(lang: string) {
    this.currentLanguage = lang;
    localStorage.setItem('language', lang);
    this.translateService.use(lang);
  }
}