import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconButtonComponent } from './icon-button.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from '../component.module';
import { By } from '@angular/platform-browser';

describe('IconButtonComponent', () => {
  let component: IconButtonComponent;
  let fixture: ComponentFixture<IconButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IconButtonComponent ], 
      imports: [AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the correct icon and label', () => {
    component.iconPath = '/assets/image/icons/sweater.svg';
    component.label = 'Sweater';
    fixture.detectChanges();

    const imgElement = fixture.debugElement.query(By.css('.clothingTypeIcon')).nativeElement;
    const labelElement = fixture.debugElement.query(By.css('.label')).nativeElement;

    expect(imgElement.src).toContain('/assets/image/icons/sweater.svg');
    expect(labelElement.textContent).toBe('Sweater');
  });

  it('should add the selected class if selected equals value', () => {
    component.selected = 'sweater';
    component.value = 'sweater';
    fixture.detectChanges();

    const buttonElement = fixture.debugElement.query(By.css('.iconButton')).nativeElement;
    expect(buttonElement.classList).toContain('selected');
  });

  it('should not add the selected class if selected does not equal value', () => {
    component.selected = 'hat';
    component.value = 'sweater';
    fixture.detectChanges();

    const buttonElement = fixture.debugElement.query(By.css('.iconButton')).nativeElement;
    expect(buttonElement.classList).not.toContain('selected');
  });

  it('should emit selectionChange with the correct value on click', () => {
    spyOn(component.selectionChange, 'emit');
    component.value = 'sweater';

    const buttonElement = fixture.debugElement.query(By.css('.iconButton')).nativeElement;
    buttonElement.click();

    expect(component.selectionChange.emit).toHaveBeenCalledOnceWith('sweater');
  });
});
