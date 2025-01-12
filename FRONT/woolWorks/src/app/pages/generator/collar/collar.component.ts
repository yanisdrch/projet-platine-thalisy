import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SweaterParams } from 'src/app/models/pattern/SweaterParams.model';

@Component({
  selector: 'app-collar',
  templateUrl: './collar.component.html',
  styleUrl: './collar.component.scss',
})
export class CollarComponent {
  @Input() generatePatternParams!: SweaterParams;
  @Output() switchComponent = new EventEmitter<void>();

  stringInfoPath = 'generator.collar.';
  imgInfoPath = '/assets/image/collar/';
  collarValues: string[] = ["round", "v", "turtle"];
  label: string = "collarType";

  clickArrow() {
    this.switchComponent.emit();
  }

  isDisabled() {
    return false;
  }
}
