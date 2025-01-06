import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';

import { MyPatternComponent } from './my-pattern.component';
import { AppModule } from 'src/app/app.module';
import { PatternService } from 'src/app/services/pattern.service';
import { User } from 'src/app/models/User.model';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';

describe('MyPatternComponent', () => {
  let component: MyPatternComponent;
  let fixture: ComponentFixture<MyPatternComponent>;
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
      declarations: [MyPatternComponent],
      imports: [AppModule],
      providers: [PatternService, Router]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MyPatternComponent);
    component = fixture.componentInstance;
    patternService = TestBed.inject(PatternService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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
    spyOn(patternService, 'getPatternByUserId').and.returnValue(of(mockResponse));
    component.getAllPatterns();
    expect(component.patterns).toEqual([mockPattern]);
    expect(patternService.getPatternByUserId).toHaveBeenCalled();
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
