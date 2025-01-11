import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPatternPageComponent } from './add-pattern-page.component';
import { Router } from '@angular/router';
import { AppModule } from 'src/app/app.module';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { PatternService } from 'src/app/services/pattern.service';
import { User } from 'src/app/models/User.model';
import { of } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FileService } from 'src/app/services/file.service';

describe('AddPatternPageComponent', () => {
  let component: AddPatternPageComponent;
  let fixture: ComponentFixture<AddPatternPageComponent>;
  let router: Router;
  let snackBarService: SnackBarService;
  let patternService: PatternService;
  let fileService: FileService;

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
      declarations: [AddPatternPageComponent ], 
      imports: [AppModule],
      providers: [
        Router,
        SnackBarService,
        PatternService,
        {
          provide: MatSnackBar,
          useValue: jasmine.createSpyObj('MatSnackBar', ['open'])
        },
        FileService
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddPatternPageComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    snackBarService = TestBed.inject(SnackBarService);
    patternService = TestBed.inject(PatternService);
    fileService = TestBed.inject(FileService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call createPattern in addPattern', () => {
    spyOn(component, 'createPattern');
    spyOnProperty(component, 'isDisabled', 'get').and.returnValue(false);
    component.addPattern();
    expect(component.createPattern).toHaveBeenCalled();
  });

  it('should call snackBarService in addPattern', () => {
    spyOn(component, 'createPattern');
    spyOn(snackBarService, 'openSnackBarError');
    component.addPattern();
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith("error.empty");
    expect(component.createPattern).not.toHaveBeenCalled();
  });

  it('should return true if descriptionFormControl is invalid', () => {
    component.descriptionFormControl.setValue('');
    expect(component.isDisabled).toBeTrue();
  });

  it('should return true if nameFormControl is invalid', () => {
    component.nameFormControl.setValue('');
    expect(component.isDisabled).toBeTrue();
  });

  it('should return true if difficultyFormControl is invalid', () => {
    component.difficultyFormControl.setValue('');
    expect(component.isDisabled).toBeTrue();
  });

  it('should return true if typeFormControl is invalid', () => {
    component.typeFormControl.setValue('');
    expect(component.isDisabled).toBeTrue();
  });
  
  it('should create the pattern', async () => {
    component.name = 'name';
    component.description = 'description';
    component.pdfFile = new File([''], 'pdf');
    component.imageFile = new File([''], 'image');
    component.type = TypePattern.SWEATER;
    component.difficulty = Difficulty.BEGINNER;

    const mockImageUrl = 'image-url';

    spyOn(fileService, 'uploadFile').and.returnValue(of(mockImageUrl));
    spyOn(patternService, 'createPattern').and.returnValue(of(mockPattern));
    spyOn(router, 'navigate');
    spyOn(snackBarService, 'openSnackBarSuccess');

    await component.createPattern();

    expect(component.isLoading).toBeFalse();
    expect(fileService.uploadFile).toHaveBeenCalledTimes(2);
    expect(patternService.createPattern).toHaveBeenCalledWith({
        name: component.name,
        description: component.description,
        type: component.type,
        difficulty: component.difficulty,
        imageUrl: mockImageUrl,
        pdfUrl: mockImageUrl 
    });
    expect(router.navigate).toHaveBeenCalledWith(['/my-pattern']);
    expect(snackBarService.openSnackBarSuccess).toHaveBeenCalledWith('success.create.pattern');
  });

  it('should handle error when creating the pattern', async () => {
    component.name = 'name';
    component.description = 'description';
    component.pdfFile = new File([''], 'pdf');
    component.imageFile = new File([''], 'image');
    component.type = TypePattern.SWEATER;
    component.difficulty = Difficulty.BEGINNER;
    spyOn(snackBarService, 'openSnackBarError');

    await component.createPattern();

    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.upload');
  });
});
