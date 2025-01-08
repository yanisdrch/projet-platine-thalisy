import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginPageComponent } from './login-page.component';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { PagesModule } from '../pages.module';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from 'src/app/components/component.module';
import { of, throwError } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { SnackBarService } from 'src/app/services/snack-bar.service';

describe('LoginComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;
  let authService: AuthService;
  let router: Router;
  let snackBarService: SnackBarService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginPageComponent],
      imports: [PagesModule, AppModule, ComponentModule, HttpClientTestingModule],
      providers: [AuthService, Router, SnackBarService]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    snackBarService = TestBed.inject(SnackBarService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should login with success', () => {
    component.email = 'email'
    component.password = 'password'
    spyOn(authService, 'login').and.returnValue(of({ token: 'token' }))
    spyOn(router, 'navigate')
    component.login()
    expect(component.email).toBe('')
    expect(component.password).toBe('')
    expect(authService.login).toHaveBeenCalledWith('email', 'password')
    expect(router.navigate).toHaveBeenCalledWith(['/home'])
    expect(sessionStorage.getItem('access_token')).toBe('token')
  });

  it('should login with error', () => {
    component.email = 'email'
    component.password = 'password'
    spyOn(authService, 'login').and.returnValue(throwError('error'))
    spyOn(router, 'navigate')
    spyOn(snackBarService, 'openSnackBarError')
    component.login()
    expect(component.email).toBe('email')
    expect(component.password).toBe('password')
    expect(authService.login).toHaveBeenCalledWith('email', 'password')
    expect(router.navigate).not.toHaveBeenCalled()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error')
  });

  it('should register with success', () => {
    component.email = 'email'
    component.password = 'password'
    component.name = 'name'
    component.confirmPassword = 'password'
    spyOn(authService, 'register').and.returnValue(of({ token: 'token' }))
    spyOn(router, 'navigate')
    component.register()
    expect(component.email).toBe('')
    expect(component.password).toBe('')
    expect(component.name).toBe('')
    expect(component.confirmPassword).toBe('')
    expect(authService.register).toHaveBeenCalledWith('email', 'password', 'name')
    expect(router.navigate).toHaveBeenCalledWith(['/home'])
    expect(sessionStorage.getItem('access_token')).toBe('token')
  });

  it('should register with error', () => {
    component.email = 'email'
    component.password = 'password'
    component.name = 'name'
    component.confirmPassword = 'password'
    spyOn(authService, 'register').and.returnValue(throwError('error'))
    spyOn(router, 'navigate')
    spyOn(snackBarService, 'openSnackBarError')
    component.register()
    expect(component.email).toBe('email')
    expect(component.password).toBe('password')
    expect(component.name).toBe('name')
    expect(component.confirmPassword).toBe('password')
    expect(authService.register).toHaveBeenCalledWith('email', 'password', 'name')
    expect(router.navigate).not.toHaveBeenCalled()
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error')
  });

  it('should reset element', () => {
    component.email = 'email'
    component.password = 'password'
    component.confirmPassword = 'confirmPassword'
    component.name = 'name'
    component.reset()
    expect(component.email).toBe('')
    expect(component.password).toBe('')
    expect(component.confirmPassword).toBe('')
    expect(component.name).toBe('')
  });

});
