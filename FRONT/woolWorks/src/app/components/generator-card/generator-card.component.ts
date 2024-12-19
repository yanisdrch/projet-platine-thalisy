import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-generator-card',
  templateUrl: './generator-card.component.html',
  styleUrls: ['./generator-card.component.scss']
})
export class GeneratorCardComponent {
  @Input() title!: string;
}
