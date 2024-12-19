import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StarsComponent } from './stars.component';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from 'src/app/pages/pages.module';
import { ComponentModule } from '../component.module';

describe('StarsComponent', () => {
  let component: StarsComponent;
  let fixture: ComponentFixture<StarsComponent>;

  beforeEach(async () => {
     await TestBed.configureTestingModule({
          declarations: [StarsComponent],
          imports: [PagesModule, AppModule, ComponentModule],
        })
          .compileComponents();

    fixture = TestBed.createComponent(StarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
