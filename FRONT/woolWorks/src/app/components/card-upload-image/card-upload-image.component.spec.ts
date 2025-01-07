import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardUploadImageComponent } from './card-upload-image.component';
import { AppModule } from 'src/app/app.module';

describe('CardUploadImageComponent', () => {
  let component: CardUploadImageComponent;
  let fixture: ComponentFixture<CardUploadImageComponent>;
  
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        declarations: [CardUploadImageComponent],
        imports: [AppModule]
      }).compileComponents();
  
      fixture = TestBed.createComponent(CardUploadImageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
