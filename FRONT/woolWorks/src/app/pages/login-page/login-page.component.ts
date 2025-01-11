import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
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
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  name: string = ''
  email: string = ''
  password: string = ''
  confirmPassword: string = ''
  emailFormControl = new FormControl('', [Utils.customEmailValidator(), Validators.required]);
  nameFormControl: FormControl = new FormControl('', [
    Validators.maxLength(255),
    Validators.required,
  ]);
  passwordFormControl: FormControl = new FormControl('', [
    Validators.maxLength(255),
    Validators.required,
  ]);
  confirmPasswordFormControl: FormControl = new FormControl('', [Validators.required]);
  nameError: string = 'error.required';
  passwordError: string = 'error.required';
  isLoading = false;
  
  constructor(private authService: AuthService, private router: Router, private snackBarService: SnackBarService, private userService: UserService) { }

  login() {
    this.isLoading = true;
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        sessionStorage.setItem('access_token', response.token);
        this.router.navigate(['/home']);
        this.reset();
        this.isLoading = false;
      },
      error: (errorMessage) => {
        this.snackBarService.openSnackBarError(errorMessage);
        this.isLoading = false;
      }
    })
  }

  register() {
    this.isLoading = true;
    this.authService.register(this.email, this.password, this.name).subscribe({
      next: (response) => {
        sessionStorage.setItem('access_token', response.token);
        this.router.navigate(['/home']);
        this.snackBarService.openSnackBarSuccess('success.subscribe');
        this.reset();
        this.isLoading = false;
      },
      error: (errorMessage) => {
        this.snackBarService.openSnackBarError(errorMessage);
        this.isLoading = false;

      }
    });
  }

  get isDisabledRegister(): boolean {
    if (this.nameFormControl.invalid) {
      this.nameError = this.nameFormControl.errors?.['required'] ? "error.required" : "error.maxLength";
    }
    if (this.passwordFormControl.invalid) {
      this.passwordError = this.passwordFormControl.errors?.['required'] ? "error.required" : "error.maxLength";
    }
    return (
      [this.email, this.password, this.name, this.confirmPassword].some(field => field.trim() === '') ||
      this.password.trim() === '' ||
      this.passwordFormControl.invalid ||
      this.nameFormControl.invalid ||
      this.password !== this.confirmPassword ||
      this.emailFormControl.hasError('email')
    );
  }
  
  get isDisabledLogin(): boolean {
    return this.passwordFormControl.invalid || this.emailFormControl.invalid;
  }

  reset() {
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
    this.name = '';
    this.emailFormControl.reset();
  }
}
