import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss'
})
export class FileUploadComponent {
  @Input() label: string = '';
  @Input() fileType: string = 'application/pdf';
  @Output() fileChange = new EventEmitter<File>();

  constructor(
    private snackBarService: SnackBarService,
  ) { }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];

    const allowedTypes = ['application/pdf'];
    
    if (file && allowedTypes.includes(file.type)) {
      this.fileChange.emit(file);
    } else {
      input.value = '';
      this.snackBarService.openSnackBarError('error.file.pdf');

    }
  }
}
