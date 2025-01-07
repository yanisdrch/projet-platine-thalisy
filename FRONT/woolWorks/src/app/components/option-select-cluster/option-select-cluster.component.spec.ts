import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptionSelectClusterComponent } from './option-select-cluster.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from '../component.module';

describe('OptionSelectClusterComponent', () => {
  let component: OptionSelectClusterComponent;
  let fixture: ComponentFixture<OptionSelectClusterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OptionSelectClusterComponent],
      imports: [AppModule, ComponentModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OptionSelectClusterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
