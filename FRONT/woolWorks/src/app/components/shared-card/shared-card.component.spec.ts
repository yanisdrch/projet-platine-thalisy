import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedCardComponent } from './shared-card.component';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';
import { User } from 'src/app/models/User.model';
import { AppModule } from 'src/app/app.module';

describe('SharedCardComponent', () => {
  let component: SharedCardComponent;
  let fixture: ComponentFixture<SharedCardComponent>;

  const mockUser: User = {
    id: 1,
    username: 'mockUsername',
    email: 'mockEmail@example.com',
    imageUrl: "ahhhh"
  };

  const mockPdfBlob = new Blob(
    [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
    { type: 'application/pdf' }
  );

  const mockImageBlob = new Blob(
    [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
    { type: 'application/png' }
  );

  const mockPatternWithImage = {
    id: 1,
    name: 'name',
    description: 'description',
    user: mockUser,
    pdf: mockPdfBlob,
    image: mockImageBlob,
    type: TypePattern.SWEATER,
    difficulty: Difficulty.BEGINNER,
    imageUrl: 'http://example.com/image.jpg', 
    pdfUrl: 'http://example.com/pattern.pdf'  
  };

  const mockPatternWithoutImage = {
    id: 1,
    name: 'name',
    description: 'description',
    user: mockUser,
    pdf: mockPdfBlob,
    type: TypePattern.SWEATER,
    difficulty: Difficulty.BEGINNER,
    imageUrl: undefined,
    pdfUrl: 'http://example.com/pattern.pdf'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SharedCardComponent], 
      imports: [AppModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedCardComponent);
    component = fixture.componentInstance;
    component.pattern = mockPatternWithImage; 
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create image when pattern has image', () => {
    component.ngOnInit();
    expect(component.imageUrl).toBe('http://example.com/image.jpg');
  });

  it('should create image when pattern has no image', () => {
    component.pattern = mockPatternWithoutImage;
    fixture.detectChanges();
    component.ngOnInit();
    expect(component.imageUrl).toBeUndefined();
  });
});
