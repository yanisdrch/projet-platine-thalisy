import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-option-select-cluster',
  templateUrl: './option-select-cluster.component.html',
  styleUrl: './option-select-cluster.component.scss'
})
export class OptionSelectClusterComponent {
  @Input() selectedValue!: string;
  @Input() values!: string[];
  @Input() stringPath!: string;
  @Output() selectionChange = new EventEmitter<string>();

  onSelect(value: string) {
    this.selectionChange.emit(value);
  }
}
