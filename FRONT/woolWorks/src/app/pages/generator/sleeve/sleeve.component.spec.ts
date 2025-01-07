import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SleeveComponent } from './sleeve.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from 'src/app/components/component.module';

describe('SleeveComponent', () => {
  let component: SleeveComponent;
  let fixture: ComponentFixture<SleeveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SleeveComponent],
      imports: [AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(SleeveComponent);
    component = fixture.componentInstance;
    component.generatePatternParams = {sleeveType: ''};
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
