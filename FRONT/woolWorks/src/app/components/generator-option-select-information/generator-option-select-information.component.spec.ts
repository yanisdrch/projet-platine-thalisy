import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneratorOptionSelectInformationComponent } from './generator-option-select-information.component';
import { ComponentModule } from '../component.module';
import { AppModule } from 'src/app/app.module';
import { SweaterParams } from 'src/app/models/pattern/SweaterParams.model';

describe('GeneratorOptionSelectInformationComponent', () => {
  let component: GeneratorOptionSelectInformationComponent;
  let fixture: ComponentFixture<GeneratorOptionSelectInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GeneratorOptionSelectInformationComponent ], 
      imports: [AppModule, ComponentModule],
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneratorOptionSelectInformationComponent);
    component = fixture.componentInstance;

    component.generatePatternParams = {collarType: ''};
    component.selectedValue = '';
    component.stringInfoPath = 'path/to/string/';
    component.imgInfoPath = 'path/to/image/';
    component.label = 'collarType';

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.imgInfo).toBe('');
    expect(component.stringInfo).toBe('path/to/string/empty.information');
    expect(component.selectedValue).toBe('');
  });

  it('should set stringInfo and imgInfo correctly in ngOnInit when generatePatternParams has label', () => {
    component.generatePatternParams = { collarType: 'testValue' };
    component.stringInfoPath = 'path/to/string/';
    component.imgInfoPath = 'path/to/image/';

    component.ngOnInit();

    expect(component.stringInfo).toBe('path/to/string/testValue.information');
    expect(component.imgInfo).toBe('path/to/image/testValue.svg');
    expect(component.selectedValue).toBe('testValue');
  });

  it('should set default stringInfo in ngOnInit when generatePatternParams does not have label', () => {

    component.ngOnInit();

    expect(component.stringInfo).toBe('path/to/string/empty.information');
    expect(component.imgInfo).toBe('');
    expect(component.selectedValue).toBe('');
  });

  it('should update imgInfo and stringInfo when chooseSelect is called with a new value', () => {

    component.chooseSelect('newValue');

    expect(component.selectedValue).toBe('newValue');
    expect((component.generatePatternParams as SweaterParams)['collarType']).toBe('newValue');
    expect(component.imgInfo).toBe('path/to/image/newValue.svg');
    expect(component.stringInfo).toBe('path/to/string/newValue.information');
  });

  it('should not update imgInfo and stringInfo when chooseSelect is called with the same value', () => {
    
    component.generatePatternParams = { collarType: 'sameValue' };

    component.chooseSelect('sameValue');

    expect(component.selectedValue).toBe('sameValue');
    expect(component.generatePatternParams['collarType']).toBe('sameValue');
    expect(component.imgInfo).toBe('path/to/image/sameValue.svg');
    expect(component.stringInfo).toBe('path/to/string/sameValue.information');
  });

  it('should render default information when imgInfo is empty', () => {
    component.imgInfo = '';

    fixture.detectChanges();

    const imgElement = fixture.nativeElement.querySelector('.info-icon');
    const pElement = fixture.nativeElement.querySelector('p');

    expect(imgElement).toBeNull();
    expect(pElement.textContent).toContain('path/to/string/empty.information');
  });
});
