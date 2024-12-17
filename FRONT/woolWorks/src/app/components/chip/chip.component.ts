import { Component, Input, OnInit } from '@angular/core';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';

@Component({
  selector: 'app-chip',
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.scss'
})
export class ChipComponent implements OnInit {
  @Input() text!: any;
  color!: string;
  value!: string;

  ngOnInit() {
    if (this.isDifficulty(this.text)) {
      this.color = 'primary';
      this.value = `Difficulty.${this.text}`; 
    } else if (this.isTypePattern(this.text)) {
      this.color = 'secondary';
      this.value = `TypePattern.${this.text}`; 
    }
  }

  private isDifficulty(value: any): value is keyof typeof Difficulty {
    return Object.keys(Difficulty).includes(value);
  }

  private isTypePattern(value: any): value is keyof typeof TypePattern {
    return Object.keys(TypePattern).includes(value);
  }
}
