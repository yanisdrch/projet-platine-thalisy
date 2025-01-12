import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadPageComponent } from './download-page.component';
import { PatternService } from 'src/app/services/pattern.service';
import { of, throwError } from 'rxjs';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from '../pages.module';
import { ComponentModule } from 'src/app/components/component.module';
import { Utils } from 'src/app/utils/utils';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

describe('DownloadPageComponent', () => {
  let component: DownloadPageComponent;
  let fixture: ComponentFixture<DownloadPageComponent>;
  let patternService: PatternService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DownloadPageComponent],
      imports: [PagesModule, AppModule, ComponentModule],
      providers: [
        PatternService,
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParamMap: {
                get: (key: string) => (key === 'type' ? 'sweater' : null),
              },
              queryParams: {},
            },
          },
        }
      ],
    }).compileComponents();

    patternService = TestBed.inject(PatternService);
    fixture = TestBed.createComponent(DownloadPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call patternService.generateSweaterPattern and download the file on successful download', () => {
    spyOn(patternService, 'generateSweaterPattern').and.returnValue(of(new Blob()));
    spyOn(Utils, 'downloadFile');
    
    component.patternName = 'Test Pattern';
    component.generatePatternParams = { type: 'sweater', name: '' };
    component.download();

    expect(patternService.generateSweaterPattern).toHaveBeenCalled();
    expect(Utils.downloadFile).toHaveBeenCalledWith(
      jasmine.any(Blob),
      'test_pattern.pdf',
      'application/pdf'
    );
    expect(component.errorDisplayed).toBe('no-name-error');
  });

  it('should set errorDisplayed to "error" when patternService.generateSweaterPattern fails', () => {
    spyOn(patternService, 'generateSweaterPattern').and.returnValue(throwError(() => new Error('Error')));

    component.generatePatternParams = { type: 'sweater', name: '' };
    component.download();

    expect(patternService.generateSweaterPattern).toHaveBeenCalled();
    expect(component.errorDisplayed).toBe('error');
  });

  it('should convert pattern name to a valid file name using toFileName method', () => {
    const result = Utils.toFileName('Test Pattern Name');
    expect(result).toBe('test_pattern_name');
  });

  it('should fallback to defaultPatternName when patternName is empty', () => {
    component.patternName = '';
    component.defaultPatternName = 'Default Pattern';
    component.generatePatternParams = { type: 'sweater', name: '' };

    spyOn(patternService, 'generateSweaterPattern').and.returnValue(of(new Blob()));

    component.download();

    expect(component.generatePatternParams.name).toBe('Default Pattern');
    expect(patternService.generateSweaterPattern).toHaveBeenCalled();
  });
});
