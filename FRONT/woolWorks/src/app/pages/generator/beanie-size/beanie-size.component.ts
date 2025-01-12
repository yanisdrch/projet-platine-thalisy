import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { BeanieParams } from 'src/app/models/pattern/BeanieParams.model';
import { BeanieSize } from 'src/app/models/pattern/BeanieSize.model';
import { SizeWidth } from 'src/app/models/pattern/SizeWidth.model';

@Component({
  selector: 'app-beanie-size',
  templateUrl: './beanie-size.component.html',
  styleUrl: './beanie-size.component.scss'
})
export class BeanieSizeComponent {
  @Input() generatePatternParams!: BeanieParams;
  @Output() switchComponentLeft = new EventEmitter<void>();
  @Output() switchComponentRight = new EventEmitter<void>();

  lengthOptions = Object.values(BeanieSize);
  lengthValues = Object.keys(BeanieSize);
  widthOptions = Object.values(SizeWidth);
  widtValues = Object.keys(SizeWidth);
  imgSize = '';
  stringSize = 'generator.beanieSize.empty.information';
  currentSelcted = '';

  lengthFormControl: FormControl = new FormControl("", [
    Validators.required,
  ]);
  widthFormControl: FormControl = new FormControl("", [
    Validators.required,
  ]);

  ngOnInit() {
    if (this.generatePatternParams.length) {
      this.lengthFormControl.setValue(this.generatePatternParams.length);
    }
    if (this.generatePatternParams.width) {
      this.widthFormControl.setValue(this.generatePatternParams.width);
    }
  }

  chooseSelect(value: string) {
    if (value === '') {
      this.imgSize = '';
      this.stringSize = 'generator.beanieSize.empty.information';
    } else if (value === 'length') {
      this.imgSize = '/assets/image/beanieSize/length.svg';
      this.stringSize = 'generator.beanieSize.length.information';
    }
    else if (value === 'width') {
      this.imgSize = '/assets/image/beanieSize/width.svg';
      this.stringSize = 'generator.beanieSize.width.information';
    }
  }

  clickArrowLeft() {
    this.switchComponentLeft.emit();
  }

  clickArrowRight() {
    this.switchComponentRight.emit();
  }

  isDisabled() {
    return false;
  }
}
