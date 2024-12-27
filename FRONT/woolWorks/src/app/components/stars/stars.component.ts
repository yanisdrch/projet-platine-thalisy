import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-stars',
  templateUrl: './stars.component.html',
  styleUrl: './stars.component.scss'
})
export class StarsComponent {
  @Input() rating!: number;
  @Input() readonly: boolean = true;
  @Input() small: boolean = true;
  @Output() ratingChange = new EventEmitter<number>();
  Math = Math;
  stars: number[] = [1, 2, 3, 4, 5];

  rate(star: number) {
    if (!this.readonly) {
      this.rating = star;
      this.ratingChange.emit(this.rating);
    }
  }
}
