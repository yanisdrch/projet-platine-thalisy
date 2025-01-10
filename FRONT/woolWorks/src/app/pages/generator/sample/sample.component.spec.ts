import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SampleComponent } from './sample.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from 'src/app/components/component.module';
import { PagesModule } from '../../pages.module';

describe('SampleComponent', () => {
  let component: SampleComponent;
  let fixture: ComponentFixture<SampleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SampleComponent],
      imports: [PagesModule, AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(SampleComponent);
    component = fixture.componentInstance;

    component.generatePatternParams = {
      nbStitch: 10,
      nbRow: 10
    }
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate inputs with greaterThanValidator', () => {
    const control = component.greaterThanValidator(4)({ value: 3 } as any);
    expect(control).toEqual({ greaterThan: true });

    const validControl = component.greaterThanValidator(4)({ value: 5 } as any);
    expect(validControl).toBeNull();
  });
  
});
