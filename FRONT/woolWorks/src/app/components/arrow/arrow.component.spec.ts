import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArrowComponent } from './arrow.component';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from 'src/app/pages/pages.module';
import { ComponentModule } from '../component.module';

describe('ArrowComponent', () => {
  let component: ArrowComponent;
  let fixture: ComponentFixture<ArrowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ArrowComponent],
      imports: [PagesModule, AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArrowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
