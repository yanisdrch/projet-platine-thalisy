import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentComponent } from './comment.component';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from 'src/app/pages/pages.module';
import { ComponentModule } from '../component.module';

describe('CommentComponent', () => {
  let component: CommentComponent;
  let fixture: ComponentFixture<CommentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CommentComponent],
      imports: [PagesModule, AppModule, ComponentModule],
    })
      .compileComponents();
    fixture = TestBed.createComponent(CommentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    component.comment = {
      id: 1,
      rating: 5,
      description: 'comment',
      user: {
        id: 1,
        username: 'name',
        email: 'email',
        imageUrl: "ahhhh"
      }
    }
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
