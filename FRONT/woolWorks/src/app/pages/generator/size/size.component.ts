import { EventEmitter, ViewEncapsulation } from '@angular/core';
import { Input } from '@angular/core';
import { Component, Output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';
import { Size } from 'src/app/models/pattern/Size.model';
import { SizeWidth } from 'src/app/models/pattern/SizeWidth.model';

@Component({
  selector: 'app-size',
  templateUrl: './size.component.html',
  styleUrl: './size.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class SizeComponent {
  @Input() generatePatternParams!: GeneratePatternParams;
  @Output() switchComponentLeft = new EventEmitter<void>();
  @Output() switchComponentRight = new EventEmitter<void>();

  sizeOptions = Object.values(Size);
  sizeValues = Object.keys(Size);
  sizeWidthOptions = Object.values(SizeWidth);
  sizeWidtValues = Object.keys(SizeWidth);
  imgSize = '';
  stringSize = 'generator.size.empty.information';
  currentSelcted = '';

  bodyFormControl: FormControl = new FormControl("", [
    Validators.required,
  ]);
  sleeveFormControl: FormControl = new FormControl("", [
    Validators.required,
  ]);
  widthFormControl: FormControl = new FormControl("", [
    Validators.required,
  ]);

  ngOnInit() {
    if (this.generatePatternParams.bodyLengthEnum) {
      this.bodyFormControl.setValue(this.generatePatternParams.bodyLengthEnum);
    }
    if (this.generatePatternParams.sleeveLengthEnum) {
      this.sleeveFormControl.setValue(this.generatePatternParams.sleeveLengthEnum);
    }
    if (this.generatePatternParams.bodyWidthEnum) {
      this.widthFormControl.setValue(this.generatePatternParams.bodyWidthEnum);
    }
  }

  chooseSelect(value: string) {
    if (value === '') {
      this.imgSize = '';
      this.stringSize = 'generator.size.empty.information';
    } else if (value === 'body') {
      this.imgSize = '/assets/image/size/body.png';
      this.stringSize = 'generator.size.body.information';
    }
    else if (value === 'sleeve') {
      this.imgSize = '/assets/image/size/sleeve.png';
      this.stringSize = 'generator.size.sleeve.information';
    }
    else if (value === 'width') {
      this.imgSize = '/assets/image/size/width.png';
      this.stringSize = 'generator.size.width.information';
    }
  }

  clickArrowLeft() {
    this.switchComponentLeft.emit();
  }

  clickArrowRight() {
    this.switchComponentRight.emit();
  }

  isDisabled() {
    return this.bodyFormControl.invalid || this.sleeveFormControl.invalid || this.widthFormControl.invalid;
  }
}
