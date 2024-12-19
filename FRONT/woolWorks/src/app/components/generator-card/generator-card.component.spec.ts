import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneratorCardComponent } from './generator-card.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from '../component.module';

describe('GeneratorCardComponent', () => {
  let component: GeneratorCardComponent;
  let fixture: ComponentFixture<GeneratorCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GeneratorCardComponent ], 
      imports: [AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneratorCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
