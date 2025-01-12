import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeanieParams } from 'src/app/models/pattern/BeanieParams.model';
import { SweaterParams } from 'src/app/models/pattern/SweaterParams.model';

@Component({
  selector: 'app-recap-card',
  templateUrl: './recap-card.component.html',
  styleUrl: './recap-card.component.scss'
})
export class RecapCardComponent {
  @Input() sweaterParams!: SweaterParams;
  @Input() beanieParams!: BeanieParams

  type: string | null = "";

  constructor(private route: ActivatedRoute) {}
  
  ngOnInit() {
    this.type = this.route.snapshot.queryParamMap.get('type');
  }
  
}
