import { Component, ViewEncapsulation } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { UserService } from 'src/app/services/user.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class LoginPageComponent {
  name: string = ''
  email: string = ''
  password: string = ''
  confirmPassword: string = ''
  emailFormControl = new FormControl('', [Utils.customEmailValidator()]);

  constructor(private authService: AuthService, private router: Router, private snackBarService: SnackBarService, private userService: UserService) { }

  login() {
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        sessionStorage.setItem('access_token', response.token);
        this.router.navigate(['/home']);
        this.reset();
      },
      error: (errorMessage) => {
        this.snackBarService.openSnackBarError(errorMessage);
      }
    })
  }

  register() {
    this.authService.register(this.email, this.password, this.name).subscribe({
      next: (response) => {
        sessionStorage.setItem('access_token', response.token);
        this.router.navigate(['/home']);
        this.snackBarService.openSnackBarSuccess('success.subscribe');
        this.reset();
      },
      error: (errorMessage) => {
        this.snackBarService.openSnackBarError(errorMessage);

      }
    });
  }

  clickRegister() {
    if (this.email === '' || this.password === '' || this.name === '' || this.confirmPassword === '') {
      this.snackBarService.openSnackBarError('error.empty');
    } else if (this.password.trim() === '') {
      this.snackBarService.openSnackBarError('error.password.format');
    } else if (this.password !== this.confirmPassword) {
      this.snackBarService.openSnackBarError('error.password');
    } else if (this.emailFormControl.hasError('email')) {
      this.snackBarService.openSnackBarError('error.email');
    } else {
      this.register();
    }
  }

  clickLogin() {
    if (this.email === '' || this.password === '') {
      this.snackBarService.openSnackBarError('error.empty');
    } else if (this.emailFormControl.hasError('email')) {
      this.snackBarService.openSnackBarError('error.email');
    } else {
      this.login();
    }
  }

  reset() {
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
    this.name = '';
    this.emailFormControl.reset();
  }
}
