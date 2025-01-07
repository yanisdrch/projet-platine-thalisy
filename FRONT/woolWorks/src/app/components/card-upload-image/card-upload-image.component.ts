import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card-upload-image',
  templateUrl: './card-upload-image.component.html',
  styleUrl: './card-upload-image.component.scss'
})
export class CardUploadImageComponent {
  imageUrl!: string;
  @Output() imageChange = new EventEmitter<File>();
  @Input() title!: string;

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files?.length) {
      this.imageChange.emit(input.files[0]);

      const reader = new FileReader();
      reader.onload = () => {
        this.imageUrl = reader.result as string;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  triggerFileInput(): void {
    const input = document.getElementById('imageUpload') as HTMLInputElement;
    if (input) {
      input.click();
    }
  }
}
