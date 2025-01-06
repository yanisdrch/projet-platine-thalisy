import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-option-select',
  templateUrl: './option-select.component.html',
  styleUrl: './option-select.component.scss'
})
export class OptionSelectComponent {
  @Input() name!: string;
  @Input() isSelected: boolean = false;
  @Output() selectionChange: EventEmitter<any> = new EventEmitter<any>();
}
