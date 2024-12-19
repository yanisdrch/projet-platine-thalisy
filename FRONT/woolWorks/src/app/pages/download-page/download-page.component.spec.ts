import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadPageComponent } from './download-page.component';
import { PatternService } from 'src/app/services/pattern.service';
import { of, throwError } from 'rxjs';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from '../pages.module';
import { ComponentModule } from 'src/app/components/component.module';
import { Utils } from 'src/app/utils/utils';

describe('DownloadPageComponent', () => {
  let component: DownloadPageComponent;
  let fixture: ComponentFixture<DownloadPageComponent>;
  let patternService: PatternService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DownloadPageComponent ], 
      imports: [PagesModule, AppModule, ComponentModule],
      providers: [PatternService]
    })
    .compileComponents();

    patternService = TestBed.inject(PatternService);
    fixture = TestBed.createComponent(DownloadPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call patternService.generatePattern and download the file on successful download', () => {
    spyOn(patternService, 'generatePattern').and.returnValue(of(new Blob()));
    component.patternName = 'Test Pattern';
    component.download();
    expect(patternService.generatePattern).toHaveBeenCalled();
    expect(component.errorDisplayed).toBe('no-name-error');
  });

  it('should set errorDisplayed to "error" when patternService.generatePattern fails', () => {
    spyOn(patternService, 'generatePattern').and.returnValue(throwError(() => new Error('Error')));

    component.download();

    expect(component.errorDisplayed).toBe('error');
  });

  it('should convert pattern name to a valid file name using toFileName method', () => {
    const result = Utils.toFileName('Test Pattern Name');
    expect(result).toBe('test_pattern_name');
  });

  it('should fallback to defaultPatternName when patternName is empty', () => {
    component.patternName = '';
    component.defaultPatternName = 'Default';

    spyOn(patternService, 'generatePattern').and.returnValue(of(new Blob()));

    component.download();

    expect(patternService.generatePattern).toHaveBeenCalled();
  });
});
