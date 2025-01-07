import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptionSelectComponent } from './option-select.component';
import { ComponentModule } from '../component.module';
import { AppModule } from 'src/app/app.module';

describe('OptionSelectComponent', () => {
  let component: OptionSelectComponent;
  let fixture: ComponentFixture<OptionSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OptionSelectComponent],
      imports: [AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(OptionSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  
});
