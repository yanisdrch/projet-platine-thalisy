import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailSharedPatternComponent } from './detail-shared-pattern.component';
import { AppModule } from 'src/app/app.module';
import { PatternService } from 'src/app/services/pattern.service';
import { ActivatedRoute } from '@angular/router';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';
import { User } from 'src/app/models/User.model';
import { of } from 'rxjs';
import { Utils } from 'src/app/utils/utils';
import { CommentService } from 'src/app/services/comment.service';

describe('DetailSharedPatternComponent', () => {
  let component: DetailSharedPatternComponent;
  let fixture: ComponentFixture<DetailSharedPatternComponent>;
  let patternService: PatternService;
  let snackBarService: SnackBarService;
  let commentService: CommentService;
  
  const mockUser: User = {
    id: 1,
    username: 'mockUsername',
    email: 'mockEmail@example.com',
    imageUrl: "aaaaahhh"
  };

  const mockPattern = {
    id: 1,
    name: 'name',
    description: 'description',
    user: mockUser,
    type: TypePattern.SWEATER,
    difficulty: Difficulty.BEGINNER,
    pdfUrl: 'http://example.com/pattern.pdf',
    imageUrl: 'http://example.com/image.jpg'
  };

  beforeEach(async () => {
    const mockActivatedRoute = {
      snapshot: {
        queryParamMap: {
          get: jasmine.createSpy('get').and.returnValue('1'),
        },
      },
    };

    await TestBed.configureTestingModule({
      declarations: [DetailSharedPatternComponent],
      imports: [AppModule],
      providers: [
        PatternService,
        SnackBarService,
        CommentService,
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailSharedPatternComponent);
    component = fixture.componentInstance;
    patternService = TestBed.inject(PatternService);
    snackBarService = TestBed.inject(SnackBarService);
    commentService = TestBed.inject(CommentService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should on init the good pattern', () => {
    spyOn(patternService, 'getPatternById').and.returnValue(of(mockPattern));
    spyOn(commentService, 'getCommentsByPatternId').and.returnValue(of([]));
    component.ngOnInit();
    expect(component.pattern).toEqual(mockPattern);
    expect(component.comments).toEqual([]);

    const mockPdfBlob = new Blob(
      [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
      { type: 'application/pdf' }
    );
  
    const mockImageBlob = new Blob(
      [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
      { type: 'application/png' }
    );
  })

  it('should download the pattern', () => {
    component.pattern = mockPattern;
    spyOn(window, 'open');
    component.downloadPattern();
    expect(window.open).toHaveBeenCalledWith(mockPattern.pdfUrl, '_blank');
  });

  it('should show error when pdf url is not available', () => {
    component.pattern = { ...mockPattern, pdfUrl: undefined };
    spyOn(snackBarService, 'openSnackBarError');
    component.downloadPattern();
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.download');
  });
});
