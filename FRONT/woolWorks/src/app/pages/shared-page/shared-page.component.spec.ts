import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';

import { SharedPageComponent } from './shared-page.component';
import { PatternService } from 'src/app/services/pattern.service';
import { of } from 'rxjs';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { User } from 'src/app/models/User.model';
import { AppModule } from 'src/app/app.module';
import { Router } from '@angular/router';

describe('SharedPageComponent', () => {
  let component: SharedPageComponent;
  let fixture: ComponentFixture<SharedPageComponent>;
  let patternService: PatternService;
  let router: Router;

  const mockUser: User = {
    id: 1,
    username: 'mockUsername',
    email: 'mockEmail@example.com',
    imageUrl: "aaaa"
  };

  const mockPdfBlob = new Blob(
    [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
    { type: 'application/pdf' }
  );

  const mockImageBlob = new Blob(
    [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
    { type: 'application/png' }
  );

  const mockPattern = {
    id: 1,
    name: 'name',
    description: 'description',
    user: mockUser,
    pdf: mockPdfBlob,
    image: mockImageBlob,
    type: TypePattern.SWEATER,
    difficulty: Difficulty.BEGINNER
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SharedPageComponent],
      imports: [AppModule],
      providers: [PatternService, Router]
    })
      .compileComponents();

    fixture = TestBed.createComponent(SharedPageComponent);
    component = fixture.componentInstance;
    patternService = TestBed.inject(PatternService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadPattern in init', () => {
    spyOn(component, 'loadPatterns');
    component.ngOnInit();
    expect(component.loadPatterns).toHaveBeenCalled();
  });

  it('should call getPattern in retry', () => {
    spyOn(component, 'getAllPatterns');
    component.retry();
    expect(component.getAllPatterns).toHaveBeenCalled();
  });

  it('should call getPattern in loadPatterns', () => {
    spyOn(component, 'getAllPatterns');
    component.loadPatterns();
    expect(component.getAllPatterns).toHaveBeenCalled();
  });

  it('should retrieve patterns from cache in loadPatterns', () => {
    expect(component.patterns).toEqual([]);
    component.pageCache.set(0, { patterns: [mockPattern], totalPatterns: 1, patternsPerPage: 10 });
    component.loadPatterns();
    expect(component.patterns).toEqual([mockPattern]);
  });

  it('should call loadPatterns in onPageChange', () => {
    spyOn(component, 'loadPatterns');
    component.onPageChange({ pageIndex: 0, pageSize: 10 });
    expect(component.loadPatterns).toHaveBeenCalled();
  });

  it('should cache data in pageCache in getPattern', () => {
    component.patternsPerPage = 10;
    component.pageCache.set(0, { patterns: [mockPattern], totalPatterns: 1, patternsPerPage: 10 });
    component.onPageChange({ pageIndex: 0, pageSize: 10 });
    expect(component.patterns).toEqual([mockPattern]);
  });

  it('should retrieve patterns from service in getPattern', () => {
    const mockResponse = {
      content: [mockPattern],
      totalElements: 1,
      size: 10,
      number: 0,
      totalPages: 1,
    };
    spyOn(patternService, 'getAllPatterns').and.returnValue(of(mockResponse));
    component.getAllPatterns();
    expect(component.patterns).toEqual([mockPattern]);
    expect(patternService.getAllPatterns).toHaveBeenCalled();
    expect(component.totalPatterns).toEqual(1);
    expect(component.patternsPerPage).toEqual(10);
    expect(component.currentPage).toEqual(0);
    expect(component.isLoading).toBeFalse();
    expect(component.pageCache.get(0)).toEqual({
      patterns: [mockPattern],
      totalPatterns: 1,
      patternsPerPage: 10,
    });
  });

  it('should call getAllPatterns in onSearchChange', fakeAsync(() => {
    spyOn(component, 'getAllPatterns');
    component.onSearchChange('hard');
    tick(300);
    expect(component.getAllPatterns).toHaveBeenCalled();
  }));

  it('should call getAllPatterns in onDifficultyChange', () => {
    spyOn(component, 'getAllPatterns');
    component.onDifficultyChange("hard");
    expect(component.getAllPatterns).toHaveBeenCalled();
  });

  it('should call getAllPatterns in onPatternTypeChange', () => {
    spyOn(component, 'getAllPatterns');
    component.onPatternTypeChange("sweater");
    expect(component.getAllPatterns).toHaveBeenCalled();
  });

  it('should call router in clickPattern', () => {
    spyOn(router, 'navigate');
    component.clickPattern(1);
    expect(router.navigate).toHaveBeenCalledWith(['detail/shared'], {
      queryParams: {
        id: 1
      }
    });
  });
});
