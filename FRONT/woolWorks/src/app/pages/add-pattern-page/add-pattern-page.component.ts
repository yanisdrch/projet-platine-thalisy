import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CreatePattern } from 'src/app/models/pattern/createPattern.model';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';
import { PatternService } from 'src/app/services/pattern.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-add-pattern-page',
  templateUrl: './add-pattern-page.component.html',
  styleUrl: './add-pattern-page.component.scss'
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

  isLoading: boolean = false;

  descriptionFormControl: FormControl = new FormControl('', [
    Validators.required,
  ]);
  nameFormControl: FormControl = new FormControl('', [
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

  constructor(private patternService: PatternService, private snackBarService: SnackBarService, private router: Router) { }

  addPattern(): void {
    if (this.isDisabled()) {
      this.snackBarService.openSnackBarError('error.empty');
    }
    else {
      this.createPattern();
    }
  }

  isDisabled(): boolean {
    if (!this.imageFile) {
        this.imageFileError = true;
    }
    if (!this.pdfFile) {
        this.pdfFileError = true;
    }

    return (
        this.imageFileError || 
        this.pdfFileError || 
        this.descriptionFormControl.invalid || 
        this.nameFormControl.invalid || 
        this.difficultyFormControl.invalid || 
        this.typeFormControl.invalid ||
        !this.imageFile ||
        !this.pdfFile
    );
  }

  async createPattern() {
    try {
        this.isLoading = true;
        
        if (this.imageFile) {
            this.imageUrl = await firstValueFrom(this.patternService.uploadFile(this.imageFile, 'image'));
        }
        if (this.pdfFile) {
            this.pdfUrl = await firstValueFrom(this.patternService.uploadFile(this.pdfFile, 'pdf'));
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
                this.router.navigate(['/shared']);
            },
            error: (error) => {
                console.error('Create pattern error:', error);
                this.snackBarService.openSnackBarError('error.createPattern');
            },
            complete: () => {
                this.isLoading = false; 
            }
        });
    } catch (error) {
        console.error('Upload error:', error);
        this.snackBarService.openSnackBarError('error.upload');
        this.isLoading = false; 
    }
}

onFileSelected(event: Event, fileType: string): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
        if (fileType === 'image') {
            this.imageFile = input.files[0];
            this.imageFileError = false;
        } else if (fileType === 'pdf') {
            this.pdfFile = input.files[0];
            this.pdfFileError = false;
        }
    }
}
}