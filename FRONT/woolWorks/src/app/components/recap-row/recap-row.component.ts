import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-recap-row',
  templateUrl: './recap-row.component.html',
  styleUrl: './recap-row.component.scss'
})
export class RecapRowComponent {
  @Input() label!: string;
  @Input() value!: string | undefined;
}
