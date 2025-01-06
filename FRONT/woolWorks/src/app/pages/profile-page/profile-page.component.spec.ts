import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfilePageComponent } from './profile-page.component';
import { UserService } from 'src/app/services/user.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { TranslateService } from '@ngx-translate/core';
import { AppModule } from 'src/app/app.module';
import { throwError } from 'rxjs';
import { PagesModule } from '../pages.module';
import { User } from 'src/app/models/User.model';

describe('ProfilePageComponent', () => {
  let component: ProfilePageComponent;
  let fixture: ComponentFixture<ProfilePageComponent>;
  let userService: UserService;
  let snackBarService: SnackBarService;
  let translateService: TranslateService;
    const mockUser: User = {
      id: 1,
      username: 'mockUsername',
      email: 'mockEmail@example.com',
      imageUrl: "aaaa"
    };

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
    component.isEditingUsername = false
    component.user.username = 'testUser';
    component.toggleUsernameEdit();
    expect(component.isEditingUsername).toBeTrue();
    expect(component.userUpdateRequest.username).toBe('testUser');
    component.toggleUsernameEdit();
    expect(component.isEditingUsername).toBeFalse();
  });

  it('should cancel username edit', () => {
    component.user.username = 'originalName';
    component.userUpdateRequest.username = 'newName';
    component.isEditingUsername = true;

    component.cancelEdit();

    expect(component.isEditingUsername).toBeFalse();
    expect(component.userUpdateRequest.username).toBe('originalName');
  });

  it('should handle empty username update', () => {
    component.userUpdateRequest.username = '   ';
    spyOn(snackBarService, 'openSnackBarError');
    component.updateUsername();
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.empty');
  });

  it('should handle username update error', () => {
    component.userUpdateRequest.username = 'newUsername';
    component.currentPassword = 'password';
    
    spyOn(userService, 'updateUser').and.returnValue(throwError(() => 'error'));
    spyOn(snackBarService, 'openSnackBarError');

    component.updateUsername();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.update.username');
  });

  it('should handle password mismatch', () => {
    component.userUpdateRequest.password = 'password1';
    component.confirmPassword = 'password2';
    
    spyOn(snackBarService, 'openSnackBarError');

    component.updatePassword();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.password');
  });

  it('should handle empty password fields', () => {
    component.userUpdateRequest.password = '';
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
