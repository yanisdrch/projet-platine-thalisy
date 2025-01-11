import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';

@Component({
  selector: 'app-recap-card',
  templateUrl: './recap-card.component.html',
  styleUrl: './recap-card.component.scss'
})
export class RecapCardComponent {
  @Input() generatePatternParams!: GeneratePatternParams;

  type: string | null = "";

  constructor(private route: ActivatedRoute) {}
  
  ngOnInit() {
    this.type = this.route.snapshot.queryParamMap.get('type');
    console.log(this.type);
  }
  
}
