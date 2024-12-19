import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-icon-button',
  templateUrl: './icon-button.component.html',
  styleUrl: './icon-button.component.scss'
})
export class IconButtonComponent {
  @Input() iconPath!: string;
  @Input() label!: string;
  @Input() selected!: string;
  @Input() value!: string;


  @Output() selectionChange = new EventEmitter<string>();

  onClick() {
    this.selectionChange.emit(this.value);
  }
}
