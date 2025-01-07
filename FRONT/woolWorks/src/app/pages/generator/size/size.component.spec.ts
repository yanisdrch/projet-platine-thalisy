import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SizeComponent } from './size.component';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';
import { Size } from 'src/app/models/pattern/Size.model';
import { PagesModule } from '../../pages.module';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from 'src/app/components/component.module';
import { SizeWidth } from 'src/app/models/pattern/SizeWidth.model';

describe('SizeComponent', () => {
  let component: SizeComponent;
  let fixture: ComponentFixture<SizeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SizeComponent],
      imports: [PagesModule, AppModule, ComponentModule],
    })
      .compileComponents();

    fixture = TestBed.createComponent(SizeComponent);
    component = fixture.componentInstance;

    component.generatePatternParams = {
      bodyLengthEnum: Size.LONG,
      sleeveLengthEnum: Size.LONG,
      bodyWidthEnum: SizeWidth.LARGE,
    }

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form controls with values from generatePatternParams', () => {
    component.ngOnInit();
    expect(component.bodyFormControl.value).toBe(Size.LONG);
    expect(component.sleeveFormControl.value).toBe(Size.LONG);
    expect(component.widthFormControl.value).toBe(SizeWidth.LARGE);
  });

  it('should select body', () => {
    component.chooseSelect('body');
    expect(component.imgSize).toBe('/assets/image/size/body.png');
    expect(component.stringSize).toBe('generator.size.body.information');
  });

  it('should select sleeve', () => {
    component.chooseSelect('sleeve');
    expect(component.imgSize).toBe('/assets/image/size/sleeve.png');
    expect(component.stringSize).toBe('generator.size.sleeve.information');
  });

  it('should select width', () => {
    component.chooseSelect('width');
    expect(component.imgSize).toBe('/assets/image/size/width.png');
    expect(component.stringSize).toBe('generator.size.width.information');
  });

  it('should select empty', () => {
    component.chooseSelect('width');
    expect(component.imgSize).toBe('/assets/image/size/width.png');
    expect(component.stringSize).toBe('generator.size.width.information');

    component.chooseSelect('');
    expect(component.imgSize).toBe('');
    expect(component.stringSize).toBe('generator.size.empty.information');
  });

  it('should emit switchComponentLeft event when clickArrowLeft is called', () => {
    spyOn(component.switchComponentLeft, 'emit');
    component.clickArrowLeft();
    expect(component.switchComponentLeft.emit).toHaveBeenCalled();
  });

  it('should emit switchComponentRight event when clickArrowRight is called', () => {
    spyOn(component.switchComponentRight, 'emit');
    component.clickArrowRight();
    expect(component.switchComponentRight.emit).toHaveBeenCalled();
  });

  it('should return true for isDisabled if any form control is invalid', () => {
    component.bodyFormControl.setValue('');
    expect(component.isDisabled()).toBeTrue();
    component.bodyFormControl.setValue('Valid');
    component.sleeveFormControl.setValue('');
    expect(component.isDisabled()).toBeTrue();
    component.sleeveFormControl.setValue('Valid');
    component.widthFormControl.setValue('');
    expect(component.isDisabled()).toBeTrue();
  });

  it('should return false for isDisabled if all form controls are valid', () => {
    component.bodyFormControl.setValue('Valid');
    component.sleeveFormControl.setValue('Valid');
    component.widthFormControl.setValue('Valid');
    expect(component.isDisabled()).toBeFalse();
  });
});
