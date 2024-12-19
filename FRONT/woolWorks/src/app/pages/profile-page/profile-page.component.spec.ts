import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfilePageComponent } from './profile-page.component';
import { UserService } from 'src/app/services/user.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { TranslateService } from '@ngx-translate/core';
import { AppModule } from 'src/app/app.module';
import { of, throwError } from 'rxjs';
import { PagesModule } from '../pages.module';

describe('ProfilePageComponent', () => {
  let component: ProfilePageComponent;
  let fixture: ComponentFixture<ProfilePageComponent>;
  let userService: UserService;
  let snackBarService: SnackBarService;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProfilePageComponent ], 
      imports: [ AppModule , PagesModule],
      providers: [UserService, SnackBarService, TranslateService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfilePageComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    snackBarService = TestBed.inject(SnackBarService);
    translateService = TestBed.inject(TranslateService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should handle error when loading user info', () => {
    spyOn(userService, 'getCurrentUser').and.returnValue(throwError(() => 'error'));
    spyOn(snackBarService, 'openSnackBarError');
    
    component.ngOnInit();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.default');
  });

  it('should select category', () => {
    component.selectCategory('security');
    expect(component.selectedCategory).toBe('security');
  });

  it('should check if category is selected', () => {
    component.selectedCategory = 'information';
    expect(component.isSelected('information')).toBeTrue();
    expect(component.isSelected('security')).toBeFalse();
  });

  it('should toggle username edit mode', () => {
    component.username = 'testUser';
    component.toggleUsernameEdit();
    
    expect(component.isEditingUsername).toBeTrue();
    expect(component.tempUsername).toBe('testUser');

    component.toggleUsernameEdit();
    expect(component.isEditingUsername).toBeFalse();
  });

  it('should cancel username edit', () => {
    component.username = 'originalName';
    component.tempUsername = 'newName';
    component.isEditingUsername = true;

    component.cancelEdit();

    expect(component.isEditingUsername).toBeFalse();
    expect(component.tempUsername).toBe('originalName');
  });

  it('should handle empty username update', () => {
    component.tempUsername = '';
    spyOn(snackBarService, 'openSnackBarError');

    component.updateUsername();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.empty');
  });

  it('should handle username update error', () => {
    component.tempUsername = 'newUsername';
    component.currentPassword = 'password';
    
    spyOn(userService, 'updateUser').and.returnValue(throwError(() => 'error'));
    spyOn(snackBarService, 'openSnackBarError');

    component.updateUsername();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.update.username');
  });

  it('should handle password mismatch', () => {
    component.newPassword = 'password1';
    component.confirmPassword = 'password2';
    
    spyOn(snackBarService, 'openSnackBarError');

    component.updatePassword();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.password');
  });

  it('should handle empty password fields', () => {
    component.newPassword = '';
    component.confirmPassword = '';
    
    spyOn(snackBarService, 'openSnackBarError');

    component.updatePassword();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.empty');
  });

  it('should change language', () => {
    spyOn(translateService, 'use');
    spyOn(localStorage, 'setItem');

    component.changeLanguage('en');

    expect(component.currentLanguage).toBe('en');
    expect(localStorage.setItem).toHaveBeenCalledWith('language', 'en');
    expect(translateService.use).toHaveBeenCalledWith('en');
  });
});
