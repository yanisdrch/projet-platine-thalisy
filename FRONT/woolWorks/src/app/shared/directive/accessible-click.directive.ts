import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[accessibleClick]',
})
export class AccessibleClickDirective {
  @Input() accessibleClick!: () => void;

  @HostListener('click', ['$event'])
  handleClick(event: MouseEvent): void {
    if (this.accessibleClick) {
      this.accessibleClick();
    }
  }

  @HostListener('keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); 
      if (this.accessibleClick) {
        this.accessibleClick();
      }
    }
  }
}
