import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

export type FooterLink = {
  label: string;
  path: string;
  type?: string;
  icon?: string;
  blank?: true;
};

export type FooterLinksGroup = {
  label: string;
  list: FooterLink[];
};

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  @Input() isSimple: boolean = false;

  links: FooterLinksGroup[] = [
    {
      label: 'footer.pattern', list: [
        { label: 'footer.generator', path: '/generator-clothing-type' },
        { label: 'footer.search', path: '/shared' },
        { label: 'footer.shared', path: '/add-pattern' },
      ]
    },
    {
      label: 'footer.personal', list: [
        { label: 'footer.profile', path: '/profile' },
        { label: 'footer.myPattern', path: '/my-pattern' },
      ]
    },
    {
      label: 'footer.support', list: [
        { label: 'mail', path: 'thalisy.contacts@gmail.com', type: 'email' },
        { label: 'footer.contact', path: '/contact' },
      ]
    },
    {
      label: 'footer.follow', list: [
        { label: 'footer.instagram', path: 'https://www.instagram.com/thalisy_platine/', icon: '/assets/image/icons/Instagram.png', blank: true }
      ]
    }
  ]

  simpleFooterLinks: FooterLinksGroup[] = [
    {
      label: 'footer.support', list: [
        { label: 'mail', path: 'thalisy.contacts@gmail.com', type: 'email' },
      ]
    },
    {
      label: 'footer.follow', list: [
        { label: 'footer.instagram', path: 'https://www.instagram.com/thalisy_platine/', icon: '/assets/image/icons/Instagram.png', blank: true }
      ]
    },
  ];

  constructor(private router: Router) { }

  goTo(route: string) {
    this.router.navigateByUrl(route);
  }
}
