import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordResetPageComponent } from './password-reset-page.component';
import { Router } from '@angular/router';
import { AppModule } from 'src/app/app.module';
import { ResetPasswordService } from 'src/app/services/reset-password.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { of, throwError } from 'rxjs';

describe('PasswordResetPageComponent', () => {
  let component: PasswordResetPageComponent;
  let fixture: ComponentFixture<PasswordResetPageComponent>;
  let resetPasswordService: ResetPasswordService;
  let router: Router;
  let snackBarService: SnackBarService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PasswordResetPageComponent ], 
      imports: [AppModule],
      providers: [Router, ResetPasswordService, SnackBarService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasswordResetPageComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    resetPasswordService = TestBed.inject(ResetPasswordService);
    snackBarService = TestBed.inject(SnackBarService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shoul reset password with empty element', () => {
    spyOn(snackBarService, 'openSnackBarError')
    component.resetPassword()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.empty')
  });

  it('should reset password with empty newPassword', () => {
    spyOn(snackBarService, 'openSnackBarError')
    component.confirmNewPassword = 'test'
    component.resetPassword()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.password')
  });

  it('should reset password with empty confirmNewPassword', () => {
    spyOn(snackBarService, 'openSnackBarError')
    component.newPassword = 'test'
    component.resetPassword()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.password')
  });

  it('should reset password with different newPassword and confirmNewPassword', () => {
    spyOn(snackBarService, 'openSnackBarError')
    component.newPassword = 'test'
    component.confirmNewPassword = 'test1'
    component.resetPassword()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.password')
  });

  it('should reset password with invalid token', () => {
    spyOn(snackBarService, 'openSnackBarError')
    spyOn(resetPasswordService, 'resetPassword').and.returnValue(throwError({status: 404}))
    component.newPassword = 'test'
    component.confirmNewPassword = 'test'
    component.token = 'test'
    component.resetPassword()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.token.invalid')
  });

  it('should reset password with error', () => {
    spyOn(snackBarService, 'openSnackBarError')
    spyOn(resetPasswordService, 'resetPassword').and.returnValue(throwError({status: 500}))
    component.newPassword = 'test'
    component.confirmNewPassword = 'test'
    component.token = 'test'
    component.resetPassword()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.change.password')
  });

  it('should reset password with success', () => {
    spyOn(snackBarService, 'openSnackBarSuccess')
    spyOn(resetPasswordService, 'resetPassword').and.returnValue(of({message: 'test'}))
    component.newPassword = 'test'
    component.confirmNewPassword = 'test'
    component.token = 'test'
    component.resetPassword()
    expect(snackBarService.openSnackBarSuccess).toHaveBeenCalledWith('success.change.password')
  });
});
