import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-loader-button',
  templateUrl: './loader-button.component.html',
  styleUrl: './loader-button.component.scss'
})
export class LoaderButtonComponent {
  @Input() label!: string;
  @Input() isLoading = false
  @Input() isDisabled = true;
  @Output() onClick: EventEmitter<any> = new EventEmitter<any>();

  clickButton() {
    this.onClick.emit();
  }
}
