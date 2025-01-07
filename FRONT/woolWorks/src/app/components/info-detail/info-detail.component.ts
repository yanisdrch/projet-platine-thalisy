import { Component, Input } from '@angular/core';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { Pattern } from 'src/app/models/pattern/pattern.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';

@Component({
  selector: 'app-info-detail',
  templateUrl: './info-detail.component.html',
  styleUrl: './info-detail.component.scss'
})
export class InfoDetailComponent {
  @Input() pattern!: Pattern;
  infoToDisplay: { label: string; value: any }[] = [];

  ngOnInit() {
    if (this.pattern) {
      this.infoToDisplay = [
        { label: "detail.type", value: TypePattern[this.pattern.type as unknown as keyof typeof TypePattern]},
        { label: "detail.difficulty", value: Difficulty[this.pattern.difficulty as unknown as keyof typeof Difficulty] }
      ];
    }
  }
}
