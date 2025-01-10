import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecapRowComponent } from './recap-row.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from '../component.module';

describe('RecapRowComponent', () => {
  let component: RecapRowComponent;
  let fixture: ComponentFixture<RecapRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecapRowComponent],
      imports: [AppModule, ComponentModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecapRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
