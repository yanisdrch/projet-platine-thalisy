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

  stringInfoPath = 'generator.collar.';
  imgInfoPath = '/assets/image/collar/';
  collarValues: string[] = ["round", "v", "turtle"];
  label: string = "collarType";

  clickArrow() {
    this.switchComponent.emit();
  }

  isDisabled() {
    return this.generatePatternParams.collarType == '' || this.generatePatternParams.collarType == undefined;
  }
}
