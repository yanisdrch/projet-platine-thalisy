import { Component, ViewEncapsulation } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ResetPasswordService } from 'src/app/services/reset-password.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-password-reset-request-page',
  templateUrl: './password-reset-request-page.component.html',
  styleUrl: './password-reset-request-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class PasswordResetRequestPageComponent {
  email: string = '';
  emailFormControl = new FormControl('', [Utils.customEmailValidator()]);
  alreadySent = false
  constructor(private resetPasswordService: ResetPasswordService, private snackBarService: SnackBarService, private router: Router) {}

  requestPasswordReset() {  
    if (this.email === '') {
      this.snackBarService.openSnackBarError("error.empty");
    }
    else {
      this.resetPasswordService.requestPasswordReset(this.email).subscribe({
        next: (_response) => {
          this.snackBarService.openSnackBarSuccess("forgetPassword.sent.message");
          this.alreadySent = true;
          this.resetForm();
        },
        error: (err) => {
          if (err.status === 404) {
            this.snackBarService.openSnackBarError("error.login.404");
          }
          else {
            this.snackBarService.openSnackBarError("error.sent.email");  
          }
        }
      });
    }       
  }

  resetForm() {
    this.email = '';
    this.emailFormControl.reset();
  }

  sentAgain() {
    this.requestPasswordReset();
  }

  goToLoginPage() {
    this.router.navigate(['/login']);
  }
}
