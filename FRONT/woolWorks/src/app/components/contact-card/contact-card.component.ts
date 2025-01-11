import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact-card',
  templateUrl: './contact-card.component.html',
  styleUrl: './contact-card.component.scss'
})
export class ContactCardComponent {

  constructor(private router: Router) {}

  onSubmit() {
    this.router.navigate(['/contact']);
  }
}
