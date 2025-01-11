import { Component, Input, ViewEncapsulation, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, Validators } from '@angular/forms';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ], 
  styleUrls: ['./input.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class InputComponent implements ControlValueAccessor {
  @Input() name: string = '';
  @Input() type: string = 'text';
  @Input() formControlInput: FormControl = new FormControl();
  @Input() messageError!: string;
  @Input() icon!: string;
  @Input() defaultValue!: any;
  @Input() min: number | null = null;
  @Input() max: number | null = null;
  value: string = ''; 

  ngOnInit() {
    if (this.defaultValue) {
      this.formControlInput = new FormControl(this.defaultValue);
    }
  }

  onChange: (value: any) => void = () => {};
  onTouched: () => void = () => {};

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
