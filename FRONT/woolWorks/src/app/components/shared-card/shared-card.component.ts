import { Component, Input, OnInit } from '@angular/core';
import { Pattern } from 'src/app/models/pattern/pattern.model';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-shared-card',
  templateUrl: './shared-card.component.html',
  styleUrls: ['./shared-card.component.scss']
})
export class SharedCardComponent implements OnInit {
  @Input() pattern!: Pattern;

  imageUrl: string | undefined;

  ngOnInit() {            
    this.imageUrl = this.pattern.imageUrl
  }
}
