import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoDetailComponent } from './info-detail.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from '../component.module';

describe('InfoDetailComponent', () => {
  let component: InfoDetailComponent;
  let fixture: ComponentFixture<InfoDetailComponent>;

  beforeEach(async () => {
  await TestBed.configureTestingModule({
      declarations: [InfoDetailComponent ], 
      imports: [AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
