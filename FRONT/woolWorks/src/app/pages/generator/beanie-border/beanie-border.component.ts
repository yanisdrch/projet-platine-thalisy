import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BeanieParams } from 'src/app/models/pattern/BeanieParams.model';

@Component({
  selector: 'app-beanie-border',
  templateUrl: './beanie-border.component.html',
  styleUrl: './beanie-border.component.scss'
})
export class BeanieBorderComponent {
  @Input() generatePatternParams!: BeanieParams;
  @Output() switchComponent = new EventEmitter<void>();

  stringInfoPath = 'generator.beanieBorder.';
  imgInfoPath = "/assets/image/beanieBorder/"
  values: string[] = ["simple", "double", "none"];
  label: string = "border";


  clickArrow() {
    this.switchComponent.emit();
  }

  isDisabled() {
    return false;
  }
}
