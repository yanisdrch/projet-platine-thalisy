import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-image-button',
  templateUrl: './image-button.component.html',
  styleUrl: './image-button.component.scss'
})
export class ImageButtonComponent {
  @Input() imagePath!: string;
  @Input() label!: string;
  @Input() alignment!: string;
  @Output() clickButton: EventEmitter<void> = new EventEmitter<void>();

  click() {
    this.clickButton.emit()
  }

}
