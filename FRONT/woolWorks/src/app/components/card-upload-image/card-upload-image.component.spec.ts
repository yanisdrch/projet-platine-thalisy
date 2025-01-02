import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardUploadImageComponent } from './card-upload-image.component';

describe('CardUploadImageComponent', () => {
  let component: CardUploadImageComponent;
  let fixture: ComponentFixture<CardUploadImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardUploadImageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardUploadImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
