import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterSelectComponent } from './filter-select.component';
import { AppModule } from 'src/app/app.module';
import { FormControl, FormGroup } from '@angular/forms';
import { By } from '@angular/platform-browser';

describe('FilterSelectComponent', () => {
  let component: FilterSelectComponent;
  let fixture: ComponentFixture<FilterSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FilterSelectComponent],
      imports: [AppModule]
    }).compileComponents();

    fixture = TestBed.createComponent(FilterSelectComponent);
    component = fixture.componentInstance;
    component.hasNoneValue = true;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update value when writeValue is called', () => {
    component.writeValue('value1');
    fixture.detectChanges();

    expect(component.value).toBe('value1');
  });

  it('should call onChange and onTouched when value changes', () => {
    const onChangeSpy = jasmine.createSpy('onChange');
    const onTouchedSpy = jasmine.createSpy('onTouched');

    component.registerOnChange(onChangeSpy);
    component.registerOnTouched(onTouchedSpy);

    component.updateValue({ value: 'value2' });

    expect(onChangeSpy).toHaveBeenCalledWith('value2');
    expect(onTouchedSpy).toHaveBeenCalled();
  });

  it('should update value and propagate change on selection', () => {
    component.label = 'Test Label';
    component.options = ['Option 1', 'Option 2'];
    component.values = ['value1', 'value2'];
    fixture.detectChanges();

    const matSelect = fixture.debugElement.query(By.css('mat-select')).nativeElement;
    matSelect.click();
    fixture.detectChanges();

    const matOptions = fixture.debugElement.queryAll(By.css('mat-option'));
    matOptions[1].nativeElement.click();
    fixture.detectChanges();

    expect(component.value).toBe('value1');
  });

  it('should allow selecting the "None" option', () => {
    component.label = 'Test Label';
    component.options = ['Option 1', 'Option 2'];
    component.values = ['value1', 'value2'];
    fixture.detectChanges();

    const matSelect = fixture.debugElement.query(By.css('mat-select')).nativeElement;
    matSelect.click();
    fixture.detectChanges();

    const matOptions = fixture.debugElement.queryAll(By.css('mat-option'));
    matOptions[0].nativeElement.click(); // Select "shared.none"
    fixture.detectChanges();

    expect(component.value).toBe('');
  });

  it('should integrate with a reactive form', () => {
    const form = new FormGroup({
      filter: new FormControl('value1'),
    });

    component.registerOnChange(form.get('filter')?.setValue.bind(form.get('filter')!));
    component.registerOnTouched(() => {});

    component.writeValue(form.get('filter')?.value);
    fixture.detectChanges();

    expect(component.value).toBe('value1');

    component.updateValue({ value: 'value2' });
    fixture.detectChanges();

    expect(form.get('filter')?.value).toBe('value2');
  });

  
});
