import { Component } from '@angular/core';
import { PatternService } from 'src/app/services/pattern.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-upload-page',
  templateUrl: './upload-page.component.html',
  styleUrl: './upload-page.component.scss'
})
export class UploadPageComponent {

  constructor(private patternService: PatternService, private snackBarService: SnackBarService) {}

  upload() {
    this.patternService.generatePattern().subscribe({
      next: (pdfUrl) => {
        window.open(pdfUrl, '_blank');
      },
      error: (error: any) => {
        this.snackBarService.openSnackBarError('error.download');
      }
    });
  }
}
