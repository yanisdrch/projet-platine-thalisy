import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { UserService } from 'src/app/services/user.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { User } from 'src/app/models/User.model';
import { UpdateRequest } from 'src/app/models/UpdateRequest.model';
import { FileService } from 'src/app/services/file.service';
import { firstValueFrom } from 'rxjs';
import { Utils } from 'src/app/utils/utils';
import { UserStateService } from 'src/app/services/user-state-service.service';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ProfilePageComponent implements OnInit {
  selectedCategory: string = 'information';
  currentPassword: string = '';
  confirmPassword: string = '';
  isEditingUsername: boolean = false;
  currentLanguage: string = 'fr';
  userUpdateRequest: UpdateRequest = {
    username: '',
    password: '',
    imageUrl: ''
  };
  imageFile!: File;
  isEditingImage: boolean = false;
  user: User = {
    id: 0,
    username: '',
    email: '',
    imageUrl: '',
  };


  constructor(
    private userService: UserService,
    private snackBarService: SnackBarService,
    private translateService: TranslateService,
    private fileService: FileService,
    private userStateService: UserStateService
  ) { }

  ngOnInit() {
    this.user = Utils.getUserFromLocalStorage();
    this.currentLanguage = localStorage.getItem('language') || 'fr';
  }
  
  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  isSelected(category: string): boolean {
    return this.selectedCategory === category;
  }

  toggleUsernameEdit() {
    if (!this.isEditingUsername) {
      this.userUpdateRequest.username = this.user.username;
    }
    this.isEditingUsername = !this.isEditingUsername;
  }

  toggleImageEdit() {
    if (!this.isEditingImage) {
      this.userUpdateRequest.imageUrl = this.user.imageUrl;
    }
    this.isEditingImage = !this.isEditingImage;
  }

  async updateUsername() {
    if (this.userUpdateRequest.username) {
      if (this.userUpdateRequest.username.trim() === '') {
        this.snackBarService.openSnackBarError('error.empty');
        return;
      }

      this.userService.updateUser(this.userUpdateRequest).subscribe({
        next: (userResponse) => {
          this.isEditingUsername = false;
          this.snackBarService.openSnackBarSuccess('success.update.username');
          this.user.username = userResponse.username;
          Utils.saveUserInLocalStorage(this.user);
        },
        error: (_error) => {
          this.snackBarService.openSnackBarError('error.update.username');
        }
      });
    }
  }

  async updateImage() {
    if (this.imageFile) {
      this.userUpdateRequest.imageUrl = await firstValueFrom(this.fileService.uploadFile(this.imageFile, 'image'));
      this.userService.updateUser(this.userUpdateRequest).subscribe({
        next: (userResponse) => {
          this.snackBarService.openSnackBarSuccess('success.update.image');
          this.isEditingImage = false;
          this.user.imageUrl = userResponse.imageUrl;
          this.userStateService.updateUser(this.user);
          Utils.saveUserInLocalStorage(this.user);
        },
        error: (_error) => {
          this.snackBarService.openSnackBarError('error.update.username');
        }
      });
    }
  }

  cancelEdit() {
    this.isEditingUsername = false;
    this.userUpdateRequest.username = this.user.username;
  }

  cancelImageEdit() {
    this.isEditingImage = false;
    this.userUpdateRequest.imageUrl = this.user.imageUrl;
  }

  private validatePasswordUpdate(): boolean {
    if (!this.userUpdateRequest.password || !this.confirmPassword) {
      this.snackBarService.openSnackBarError('error.empty');
      return false;
    }
    if (this.userUpdateRequest.password !== this.confirmPassword) {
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
      password: this.userUpdateRequest.password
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
    this.userUpdateRequest.password = '';
    this.confirmPassword = '';
  }

  changeLanguage(lang: string) {
    this.currentLanguage = lang;
    localStorage.setItem('language', lang);
    this.translateService.use(lang);
  }

  onImageFileChange(file: File): void {
    this.imageFile = file;
  }
}