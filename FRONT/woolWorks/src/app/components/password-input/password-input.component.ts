import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-password-input',
  templateUrl: './password-input.component.html',
  styleUrls: ['./password-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PasswordInputComponent),
      multi: true
    }
  ]
})
export class PasswordInputComponent implements ControlValueAccessor {
  @Input() showForgotPasswordLink: boolean = false;
  @Input() name: string = '';
  @Input() formControlInput: FormControl = new FormControl();
  @Input() messageError!: string;
  value: string = '';
  hide = true;

  constructor(private router: Router) { }

  onChange: (value: any) => void = () => { };
  onTouched: () => void = () => { };

  togglePasswordVisibility(): void {
    this.hide = !this.hide;
  }

  forgotPassword(): void {
    this.router.navigate(['/forgot-password']);
  }


  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  updateValue(event: any): void {
    this.value = event.target.value;
    this.onChange(this.value);
    this.onTouched();
  }
}
