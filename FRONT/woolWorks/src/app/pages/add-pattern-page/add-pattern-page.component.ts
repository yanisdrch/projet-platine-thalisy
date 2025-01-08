import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CreatePattern } from 'src/app/models/pattern/createPattern.model';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';
import { PatternService } from 'src/app/services/pattern.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { firstValueFrom } from 'rxjs';
import { FileService } from 'src/app/services/file.service';

@Component({
  selector: 'app-add-pattern-page',
  templateUrl: './add-pattern-page.component.html',
  styleUrl: './add-pattern-page.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddPatternPageComponent {

  difficultiesValues = Object.keys(Difficulty);
  difficulties = Object.values(Difficulty);
  patternTypesValues = Object.keys(TypePattern);
  patternTypes = Object.values(TypePattern);

  name = "";
  description = "";
  pdfUrl: string = "";
  imageUrl: string = "";
  type!: TypePattern;
  difficulty!: Difficulty;
  imageFile!: File;
  pdfFile!: File;
  messageErrorName = "error.required"
  isLoading: boolean = false;

  descriptionFormControl: FormControl = new FormControl(this.description, [
    Validators.required,
  ]);
  nameFormControl: FormControl = new FormControl('', [
    Validators.maxLength(255),
    Validators.required,
  ]);
  difficultyFormControl: FormControl = new FormControl('', [
    Validators.required,
  ]);
  typeFormControl: FormControl = new FormControl('', [
    Validators.required,
  ]);
  pdfFileError: boolean = false;
  imageFileError: boolean = false;

  constructor(private patternService: PatternService, private snackBarService: SnackBarService, private router: Router, private fileService: FileService) { }

  addPattern(): void {
    if (this.isDisabled) {
      this.snackBarService.openSnackBarError('error.empty');
    }
    else {
      this.createPattern();
    }
  }

  get isDisabled(): boolean {
    if (this.nameFormControl.invalid) {
      this.messageErrorName = this.nameFormControl.errors?.['required'] ? "error.required" : "error.maxLength";
    }
    if (!this.imageFile) {
      this.imageFileError = true;
    }
    if (!this.pdfFile) {
      this.pdfFileError = true;
    }

    if (this.description === "<p></p>") {
      this.description = "";
    }
    return (
      this.imageFileError ||
      this.pdfFileError ||
      (this.description === "") ||
      this.nameFormControl.invalid ||
      this.difficultyFormControl.invalid ||
      this.typeFormControl.invalid
    );
  }

  async createPattern() {
    try {
      this.isLoading = true;

      if (this.imageFile) {
        this.imageUrl = await firstValueFrom(this.fileService.uploadFile(this.imageFile, 'image'));
      }
      if (this.pdfFile) {
        this.pdfUrl = await firstValueFrom(this.fileService.uploadFile(this.pdfFile, 'pdf'));
      }

      const createPattern: CreatePattern = {
        name: this.name,
        description: this.description,
        type: this.type,
        difficulty: this.difficulty,
        imageUrl: this.imageUrl,
        pdfUrl: this.pdfUrl
      };

      this.patternService.createPattern(createPattern).subscribe({
        next: (_response) => {
          this.snackBarService.openSnackBarSuccess('success.create.pattern');
          this.router.navigate(['/my-pattern']);
        },
        error: (_error) => {
          this.snackBarService.openSnackBarError('error.createPattern');
          this.isLoading = false;
        },
        complete: () => {
          this.isLoading = false;
        }
      });
    } catch (error) {
      this.snackBarService.openSnackBarError('error.upload');
      this.isLoading = false;
    }
  }

  onImageFileChange(file: File): void {
    this.imageFile = file;
    this.imageFileError = false;
  }

  onPdfFileChange(file: File): void {
    this.pdfFile = file;
    this.pdfFileError = false;
  }
}