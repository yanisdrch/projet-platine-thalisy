import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageButtonComponent } from './image-button.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from '../component.module';
import { By } from '@angular/platform-browser';

describe('ImageButtonComponent', () => {
  let component: ImageButtonComponent;
  let fixture: ComponentFixture<ImageButtonComponent>;


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImageButtonComponent ], 
      imports: [AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should apply the correct alignment class', () => {
    component.alignment = 'center';
    fixture.detectChanges();

    const labelElement = fixture.debugElement.query(By.css('.label')).nativeElement;
    expect(labelElement.classList).toContain('center');
  });

  it('should emit clickButton event on button click', () => {
    spyOn(component.clickButton, 'emit');

    const buttonElement = fixture.debugElement.query(By.css('#image-button-container')).nativeElement;
    buttonElement.click();

    expect(component.clickButton.emit).toHaveBeenCalledTimes(1);
  });

  it('should not apply an alignment class if alignment is not set', () => {
    component.alignment = '';
    fixture.detectChanges();

    const labelElement = fixture.debugElement.query(By.css('.label')).nativeElement;
    expect(labelElement.classList.length).toBe(1);
  });
});
