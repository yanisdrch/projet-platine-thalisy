import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { PasswordInputComponent } from './password-input.component';
import { FormsModule } from '@angular/forms';
import { ComponentModule } from '../component.module';
import { AppModule } from 'src/app/app.module';


describe('PasswordInputComponent', () => {
  let component: PasswordInputComponent;
  let fixture: ComponentFixture<PasswordInputComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PasswordInputComponent],
      imports: [AppModule, ComponentModule],
      providers: [Router]
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordInputComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle password visibility', () => {
    expect(component.hide).toBeTrue();
    component.togglePasswordVisibility();
    expect(component.hide).toBeFalse()
    component.togglePasswordVisibility();
    expect(component.hide).toBeTrue();
  });

  it('should navigate to forgot password page', () => {
    spyOn(router, 'navigate');
    component.forgotPassword();
    expect(router.navigate).toHaveBeenCalledWith(['/forgot-password']);
  });

  it('should register onChange and onTouched', () => {
    const onChangeSpy = jasmine.createSpy('onChange');
    const onTouchedSpy = jasmine.createSpy('onTouched');

    component.registerOnChange(onChangeSpy);
    component.registerOnTouched(onTouchedSpy);

    component.updateValue({ target: { value: 'test' } });

    expect(component.value).toBe('test'); 
    expect(onChangeSpy).toHaveBeenCalledWith('test');
    expect(onTouchedSpy).toHaveBeenCalled();
  });
});
