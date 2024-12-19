import { Component, Input } from '@angular/core';

export type BackgroundPosition = 'left' | 'right' | 'top' | 'bottom';


@Component({
  selector: 'app-page-background',
  templateUrl: './page-background.component.html',
  styleUrl: './page-background.component.scss'
})
export class PageBackgroundComponent {
  @Input() backgroundUrl!: string;
  @Input() position: BackgroundPosition = 'left';
}