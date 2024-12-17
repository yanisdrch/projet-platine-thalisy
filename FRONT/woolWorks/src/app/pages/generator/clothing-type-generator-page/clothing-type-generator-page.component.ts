import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-clothing-type-generator-page',
  templateUrl: './clothing-type-generator-page.component.html',
  styleUrl: './clothing-type-generator-page.component.scss'
})
export class ClothingTypeGeneratorPageComponent {
  selected = "";

  constructor(private router: Router) { }

  onSubmit() {
    this.router.navigate(['/generator'], { queryParams: { type: this.selected } });
  }

  selectionChange(event: string) {
    this.selected = event;
  }

  isDisabled() {
    return this.selected.length == 0;
  }
}
