import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecapCardComponent } from './recap-card.component';
import { ComponentModule } from '../component.module';
import { AppModule } from 'src/app/app.module';

describe('RecapCardComponent', () => {
  let component: RecapCardComponent;
  let fixture: ComponentFixture<RecapCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecapCardComponent],
      imports: [ComponentModule, AppModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecapCardComponent);
    component = fixture.componentInstance;
    component.generatePatternParams = {collarType: undefined};
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
