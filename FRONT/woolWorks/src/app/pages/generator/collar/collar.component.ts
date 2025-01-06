import { Component, EventEmitter, Input, Output } from '@angular/core';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';

@Component({
  selector: 'app-collar',
  templateUrl: './collar.component.html',
  styleUrl: './collar.component.scss',
})
export class CollarComponent {
  @Input() generatePatternParams!: GeneratePatternParams;
  @Output() switchComponent = new EventEmitter<void>();

  imgCollar = '';
  stringInfo = 'generator.collar.empty.information';
  currentSelcted = '';

  collarType: string = '';

  collarValues: string[] = ["round", "v", "turtle"]

  ngOnInit() {
    if (this.generatePatternParams.collarType) {
      this.collarType = this.generatePatternParams.collarType;
      this.imgCollar = '/assets/image/collar/' + this.collarType + '.svg';
      this.stringInfo = 'generator.collar.' + this.collarType + '.information';
    }
  }

  chooseSelect(value: string) {
    if (this.collarType == '' || this.collarType != value) {
      this.collarType = value;
      this.generatePatternParams.collarType = value;

      this.imgCollar = '/assets/image/collar/' + this.collarType + '.svg';
      this.stringInfo = 'generator.collar.' + this.collarType + '.information';
    }
  }

  clickArrow() {
    this.switchComponent.emit();
  }

  isDisabled() {
    return this.collarType == '';
  }
}
