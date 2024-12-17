import { Component, ElementRef, EventEmitter, forwardRef, HostListener, Input, Output, ViewEncapsulation } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-filter-select',
  templateUrl: './filter-select.component.html',
  styleUrl: './filter-select.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FilterSelectComponent),
      multi: true
    }
  ],
  encapsulation: ViewEncapsulation.None
})
export class FilterSelectComponent implements ControlValueAccessor {
  @Input() label!: string;
  @Input() options!: any[];
  @Input() values!: any[];
  @Input() formControlInput: FormControl = new FormControl();
  @Input() messageError!: string;
  @Input() hasNoneValue: boolean = false;
  @Input() defaultValue!: any;
  @Input() hasSelectionChange: boolean = true;
  @Output() selectionChange: EventEmitter<any> = new EventEmitter<any>()
  constructor(private elementRef: ElementRef) { }

  ngOnInit() {
    if (this.defaultValue) {
      this.formControlInput = new FormControl(this.defaultValue);
    }
  }

  value: string = '';

  onChange: (value: any) => void = () => { };
  onTouched: () => void = () => { };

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
    this.value = event.value;
    this.onChange(this.value);
    this.onTouched();
    if (this.hasSelectionChange) {
      this.selectionChange.emit();
    }
  }

  onBlur(): void {
    if (this.hasSelectionChange) {
      console.log("dans le blur");
      
      if (!this.formControlInput.value) {
        this.value = '';
        this.onChange(this.value);
      }
      this.selectionChange.emit();
    }
  }
}
