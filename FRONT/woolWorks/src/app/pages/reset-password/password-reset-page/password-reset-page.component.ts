import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResetPasswordService } from 'src/app/services/reset-password.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-password-reset-page',
  templateUrl: './password-reset-page.component.html',
  styleUrl: './password-reset-page.component.scss',  
  encapsulation: ViewEncapsulation.None,
})
export class PasswordResetPageComponent {
  newPassword: string = '';
  confirmNewPassword: string = ''
  token: string = '';
  
  constructor(private resetPasswordService: ResetPasswordService, 
    private snackBarService: SnackBarService,
    private router: Router, 
    private route: ActivatedRoute) {}

  ngOnInit(): void {    
    this.token = this.route.snapshot.queryParams['token'];
  }

  resetPassword() {
    if (this.newPassword !== this.confirmNewPassword) {
      this.snackBarService.openSnackBarError('error.password');
      return;
    }
    else if (this.newPassword == '' || this.confirmNewPassword == '') {
      this.snackBarService.openSnackBarError("error.empty");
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
}
