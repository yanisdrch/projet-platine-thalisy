import { Component, EventEmitter, Input, Output } from '@angular/core';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';

@Component({
  selector: 'app-sleeve',
  templateUrl: './sleeve.component.html',
  styleUrl: './sleeve.component.scss'
})
export class SleeveComponent {
  @Input() generatePatternParams!: GeneratePatternParams;
  @Output() switchComponentLeft = new EventEmitter<void>();
  @Output() switchComponentRight = new EventEmitter<void>();

  stringInfoPath = 'generator.sleeve.';
  imgInfoPath = "/assets/image/sleeve/"
  values: string[] = ["straight", "puffy", "flared"];
  label: string = "sleeveType";


  clickRightArrow() {
    this.switchComponentRight.emit();
  }

  clickLeftArrow() {
    this.switchComponentLeft.emit();
  }

  isDisabled() {
    return this.generatePatternParams.sleeveType == '' || this.generatePatternParams.sleeveType == undefined;
  }
}
