import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoaderButtonComponent } from './loader-button.component';
import { AppModule } from 'src/app/app.module';

describe('LoaderButtonComponent', () => {
  let component: LoaderButtonComponent;
  let fixture: ComponentFixture<LoaderButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoaderButtonComponent],
      imports: [AppModule]
    }).compileComponents();

    fixture = TestBed.createComponent(LoaderButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit click event', () => {
    spyOn(component.onClick, 'emit');
    component.clickButton();
    expect(component.onClick.emit).toHaveBeenCalled();
  });
});
