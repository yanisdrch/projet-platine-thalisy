import { Component, Input } from '@angular/core';
import { BeanieParams } from 'src/app/models/pattern/BeanieParams.model';
import { SweaterParams } from 'src/app/models/pattern/SweaterParams.model';

@Component({
  selector: 'app-generator-option-select-information',
  templateUrl: './generator-option-select-information.component.html',
  styleUrl: './generator-option-select-information.component.scss'
})
export class GeneratorOptionSelectInformationComponent {
  @Input() generatePatternParams!: SweaterParams | BeanieParams;
  @Input() stringInfoPath!: string;
  @Input() imgInfoPath!: string;
  @Input() values!: string[];
  @Input() label!: string;

  imgInfo = '';
  stringInfo = '';
  currentSelcted = '';

  selectedValue: string = '';

  ngOnInit() {
    this.stringInfo = this.stringInfoPath + 'empty.information';
    if ((this.generatePatternParams as { [key: string]: any })[this.label]) {
      this.selectedValue = (this.generatePatternParams as { [key: string]: any })[this.label];
      this.imgInfo = this.imgInfoPath + this.selectedValue + '.svg';
      this.stringInfo = this.stringInfoPath + this.selectedValue + '.information';
    }
  }

  chooseSelect(value: string) {
    if (this.selectedValue == '' || this.selectedValue != value) {
      this.selectedValue = value;
      (this.generatePatternParams as { [key: string]: any })[this.label] = value;

      this.imgInfo = this.imgInfoPath + this.selectedValue + '.svg';
      this.stringInfo = this.stringInfoPath + this.selectedValue + '.information';
    }
  }

}
