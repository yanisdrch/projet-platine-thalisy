import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarComponent } from './navbar.component';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from 'src/app/pages/pages.module';
import { ComponentModule } from '../component.module';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let authService: AuthService; 
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NavbarComponent], 
      imports: [AppModule], 
      providers: [AuthService, Router]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should isOpen to be false', () => {
    expect(component.isOpen).toBeFalse();
  });

 
  it('should openToggle change isOpen to true', () => {
    expect(component.isOpen).toBeFalse();
    component.openToggle();
    expect(component.isOpen).toBeTrue();
  });

  it('should openToggle change isOpen to false', () => {
    component.isOpen = true;
    expect(component.isOpen).toBeTrue();
    component.openToggle();
    expect(component.isOpen).toBeFalse();
  });

  it('should disconnect', () => {
    spyOn(authService, 'disconnect');
    spyOn(router, 'navigateByUrl');
    component.disconnect();
    expect(authService.disconnect).toHaveBeenCalled();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
  });

});
