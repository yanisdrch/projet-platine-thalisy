import { Component, EventEmitter, Input, Output } from '@angular/core';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';

@Component({
  selector: 'app-option-select-cluster',
  templateUrl: './option-select-cluster.component.html',
  styleUrl: './option-select-cluster.component.scss'
})
export class OptionSelectClusterComponent {
  // @Input() generatePatternParams!: GeneratePatternParams;
  @Input() selectedValue!: string;
  @Input() values!: string[];
  @Output() selectionChange = new EventEmitter<string>();
  // @Input() imgInfo!: string;
  // @Input() stringInfo!: string;
  // @Input() imgPath!: string;
  // @Input() stringPath!: string;
  
  // chooseSelect(value: string) {
  //   if (this.selectedValue == '' || this.selectedValue != value) {
  //     this.selectedValue = value;
  //     this.generatePatternParams.collarType = value;

  //     this.imgInfo = this.imgPath + this.selectedValue + '.svg';
  //     this.stringInfo = this.stringPath + this.selectedValue + '.information';
  //   }
  // }

  onSelect(value: string) {
    this.selectionChange.emit(value); // Emit the selected value to the parent
  }
}
