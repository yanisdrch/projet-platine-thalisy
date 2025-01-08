import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Validators } from '@angular/forms';
import { ResetPasswordService } from 'src/app/services/reset-password.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-password-reset-page',
  templateUrl: './password-reset-page.component.html',
  styleUrl: './password-reset-page.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class PasswordResetPageComponent {
  newPassword: string = '';
  confirmNewPassword: string = ''
  token: string = '';
  passwordFormControl: FormControl = new FormControl('', [
    Validators.maxLength(255),
    Validators.required,
  ]);
  passwordError: string = 'error.required';


  constructor(private resetPasswordService: ResetPasswordService,
    private snackBarService: SnackBarService,
    private router: Router,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParams['token'];
  }

  resetPassword() {
    if (this.newPassword !== this.confirmNewPassword) {
      this.snackBarService.openSnackBarError('error.password');
      return;
    }
    this.resetPasswordService.resetPassword(this.token, this.newPassword).subscribe({
      next: (_response) => {
        this.snackBarService.openSnackBarSuccess("success.change.password");
        this.router.navigate(['/login']);
      },
      error: (err) => {
        if (err.status === 404) {
          this.snackBarService.openSnackBarError("error.token.invalid");
        }
        else {
          this.snackBarService.openSnackBarError("error.change.password");
        }
      }
    });
  }

  goToLoginPage() {
    this.router.navigate(['/login']);
  }

  get isDisabled(): boolean {
    if (this.passwordFormControl.invalid) {
      this.passwordError = this.passwordFormControl.errors?.['required'] ? "error.required" : "error.maxLength";
    }
    return this.passwordFormControl.invalid || this.confirmNewPassword == '';
  }
}
