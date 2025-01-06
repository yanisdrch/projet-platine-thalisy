import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollarComponent } from './collar.component';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';
import { GeneratorPageComponent } from '../generator-page/generator-page.component';
import { PagesModule } from '../../pages.module';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from 'src/app/components/component.module';

describe('CollarComponent', () => {
  let component: CollarComponent;
  let fixture: ComponentFixture<CollarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GeneratorPageComponent],
      imports: [PagesModule, AppModule, ComponentModule],
    }).compileComponents();

    fixture = TestBed.createComponent(CollarComponent);
    component = fixture.componentInstance;

    component.generatePatternParams = {collarType: ''};

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize collarType, imgCollar, and stringInfo when generatePatternParams.collarType is defined', () => {
    component.generatePatternParams = {
      collarType: 'v-neck',
    } as GeneratePatternParams;

    component.ngOnInit();

    expect(component.collarType).toBe('v-neck');
    expect(component.imgCollar).toBe('/assets/image/collar/v-neck.svg');
    expect(component.stringInfo).toBe('generator.collar.v-neck.information');
  });

  it('should not initialize collarType, imgCollar, and stringInfo when generatePatternParams.collarType is undefined', () => {
    component.generatePatternParams = {} as GeneratePatternParams;

    component.ngOnInit();

    expect(component.collarType).toBe('');
    expect(component.imgCollar).toBe('');
    expect(component.stringInfo).toBe('generator.collar.empty.information');
  });

  beforeEach(() => {
    component.generatePatternParams = {} as GeneratePatternParams;
  });

  it('should update collarType, imgCollar, and stringInfo if collarType is empty', () => {
    component.chooseSelect('round-neck');

    expect(component.collarType).toBe('round-neck');
    expect(component.generatePatternParams.collarType).toBe('round-neck');
    expect(component.imgCollar).toBe('/assets/image/collar/round-neck.svg');
    expect(component.stringInfo).toBe(
      'generator.collar.round-neck.information'
    );
  });

  it('should update collarType, imgCollar, and stringInfo if a new value is selected', () => {
    component.collarType = 'v-neck';
    component.chooseSelect('round-neck');

    expect(component.collarType).toBe('round-neck');
    expect(component.generatePatternParams.collarType).toBe('round-neck');
    expect(component.imgCollar).toBe('/assets/image/collar/round-neck.svg');
    expect(component.stringInfo).toBe(
      'generator.collar.round-neck.information'
    );
  });

  it('should not update collarType, imgCollar, or stringInfo if the same value is selected', () => {
    component.collarType = 'round-neck';
    component.chooseSelect('round-neck');

    expect(component.collarType).toBe('round-neck');
    expect(component.generatePatternParams.collarType).toBeUndefined();
    expect(component.imgCollar).toBe('');
    expect(component.stringInfo).toBe('generator.collar.empty.information');
  });

  it('should emit the switchComponent event', () => {
    spyOn(component.switchComponent, 'emit');

    component.clickArrow();

    expect(component.switchComponent.emit).toHaveBeenCalled();
  });

  it('should return true if collarType is empty', () => {
    component.collarType = '';
    expect(component.isDisabled()).toBeTrue();
  });

  it('should return false if collarType is not empty', () => {
    component.collarType = 'v-neck';
    expect(component.isDisabled()).toBeFalse();
  });
});
