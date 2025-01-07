import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardCommentsComponent } from './card-comments.component';
import { PagesModule } from 'src/app/pages/pages.module';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from '../component.module';
import { CommentService } from 'src/app/services/comment.service';
import { of } from 'rxjs';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { Comment } from 'src/app/models/comment/Comment.model';

describe('CardCommentsComponent', () => {
  let component: CardCommentsComponent;
  let fixture: ComponentFixture<CardCommentsComponent>;
  let commentService: CommentService;
  let snackBarService: SnackBarService;

  const mockComment: Comment = {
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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CardCommentsComponent],
      imports: [PagesModule, AppModule, ComponentModule],
      providers: [CommentService, SnackBarService]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CardCommentsComponent);
    component = fixture.componentInstance;
    commentService = TestBed.inject(CommentService);
    snackBarService = TestBed.inject(SnackBarService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add comment', () => {
    component.idPattern = 1;
    spyOn(commentService, 'addComment').and.returnValue(of(mockComment));
    component.addComment();
    expect(commentService.addComment).toHaveBeenCalled();
  });

  it('should change rating', () => {
    expect(component.rating).toEqual(0);
    component.changeRating(5);
    expect(component.rating).toEqual(5);
  });

  it('should reset', () => {
    component.rating = 5;
    component.comment = 'comment';
    component.reset();
    expect(component.rating).toEqual(0);
    expect(component.comment).toEqual('');
  });

  it('should click add comment when rating is superior of 0', () => {
    spyOn(component, 'addComment');
    component.rating = 5;
    component.clickAddComment();
    expect(component.addComment).toHaveBeenCalled();
  });

  it('should not click add comment when rating is 0', () => {
    spyOn(snackBarService, 'openSnackBarError');
    component.rating = 0;
    component.clickAddComment();
    expect(snackBarService.openSnackBarError).toHaveBeenCalledWith('error.add.comment.rating');
  });

  it('should calculate average', () => {
    component.comments = [mockComment];
    component.calculateAverage();
    expect(component.ratingAverage).toEqual(5);
  });

});
