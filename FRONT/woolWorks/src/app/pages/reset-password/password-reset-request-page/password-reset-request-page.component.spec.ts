import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordResetRequestPageComponent } from './password-reset-request-page.component';
import { AppModule } from 'src/app/app.module';
import { ResetPasswordService } from 'src/app/services/reset-password.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { throwError } from 'rxjs/internal/observable/throwError';
import { of } from 'rxjs';
import { PagesModule } from '../../pages.module';

describe('PasswordResetRequestPageComponent', () => {
  let component: PasswordResetRequestPageComponent;
  let fixture: ComponentFixture<PasswordResetRequestPageComponent>;
  let resetPasswordService: ResetPasswordService;
  let snackBarService: SnackBarService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PasswordResetRequestPageComponent], 
      imports: [AppModule, PagesModule],
      providers: [ResetPasswordService, SnackBarService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasswordResetRequestPageComponent);
    component = fixture.componentInstance;
    resetPasswordService = TestBed.inject(ResetPasswordService);
    snackBarService = TestBed.inject(SnackBarService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it ('should request password reset with empty email', () => {
    spyOn(snackBarService, 'openSnackBarError')
    component.requestPasswordReset()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.empty')
  });

  it('should request password with email and success', () => {
    spyOn(resetPasswordService, 'requestPasswordReset').and.returnValue(of({}))
    spyOn(snackBarService, 'openSnackBarSuccess')
    component.email = 'test'
    component.requestPasswordReset()
    expect(resetPasswordService.requestPasswordReset).toHaveBeenCalledWith('test')
    expect(snackBarService.openSnackBarSuccess).toHaveBeenCalledWith('forgetPassword.sent.message')
    expect(component.alreadySent).toBeTrue()
    expect(component.email).toBe('')
    expect(component.emailFormControl.value).toBeNull()
  });
  it('should request password with email and error 404', () => {
    spyOn(resetPasswordService, 'requestPasswordReset').and.returnValue(throwError({status: 404}))
    spyOn(snackBarService, 'openSnackBarError')
    component.email = 'test'
    component.requestPasswordReset()
    expect(resetPasswordService.requestPasswordReset).toHaveBeenCalledWith('test')
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.login.404')
  });
  it('should request password with email and error', () => { 
    spyOn(resetPasswordService, 'requestPasswordReset').and.returnValue(throwError({status: 500}))
    spyOn(snackBarService, 'openSnackBarError')
    component.email = 'test'
    component.requestPasswordReset()
    expect(resetPasswordService.requestPasswordReset).toHaveBeenCalledWith('test')
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.sent.email')
  });

  it('should reset form', () => {
    component.email = 'test'
    component.emailFormControl.setValue('test')
    component.resetForm()
    expect(component.email).toBe('')
    expect(component.emailFormControl.value).toBeNull()
  });

  it('should sent again', () => {
    spyOn(component, 'requestPasswordReset')
    component.sentAgain()
    expect(component.requestPasswordReset).toHaveBeenCalled()
  });

});
