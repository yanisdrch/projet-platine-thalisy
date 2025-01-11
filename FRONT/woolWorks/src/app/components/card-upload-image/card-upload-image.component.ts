import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-card-upload-image',
  templateUrl: './card-upload-image.component.html',
  styleUrl: './card-upload-image.component.scss'
})
export class CardUploadImageComponent {
  imageUrl!: string;
  @Output() imageChange = new EventEmitter<File>();
  @Input() title!: string;

  constructor(
    private snackBarService: SnackBarService,
  ) { }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/svg'];

    if (file && allowedTypes.includes(file.type)) {
      this.imageChange.emit(file);

      const reader = new FileReader();
      reader.onload = () => {
        this.imageUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    } else {
      input.value = '';
      this.snackBarService.openSnackBarError('error.file.image');
    }

  }

  triggerFileInput(): void {
    const input = document.getElementById('imageUpload') as HTMLInputElement;
    if (input) {
      input.click();
    }
  }
}
