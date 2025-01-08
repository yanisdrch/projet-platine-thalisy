import { ChangeDetectorRef, Component, Input, ViewEncapsulation } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Comment } from 'src/app/models/comment/Comment.model';
import { CreateComment } from 'src/app/models/comment/CreateComment.model';
import { CommentService } from 'src/app/services/comment.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-card-comments',
  templateUrl: './card-comments.component.html',
  styleUrl: './card-comments.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class CardCommentsComponent {
  @Input() comments!: Comment[] | undefined;
  @Input() idPattern!: number;
  @Input() ratingAverage!: number;
  rating = 0;
  comment = '';
  isLoading = false;
  commentFormControl: FormControl = new FormControl('', [
    Validators.maxLength(255),
  ]);

  constructor(private commentService: CommentService, private snackBarService: SnackBarService, private cdr: ChangeDetectorRef) { }

  addComment() {
    this.isLoading = true;
    const createComment: CreateComment = {
      rating: this.rating,
      description: this.comment
    }
    this.commentService.addComment(this.idPattern, createComment).subscribe((comment) => {
      this.reset();
      if (!this.comments) {
        this.comments = [];
      }
      this.comments = [...this.comments, comment];
      this.calculateAverage();
      this.isLoading = false;
    });
  }

  changeRating(rating: number) {
    this.rating = rating;
  }

  reset() {
    this.rating = 0;
    this.comment = '';
  }

  clickAddComment() {
    if (this.rating === 0) {
      this.snackBarService.openSnackBarError('error.add.comment.rating');
    } else {
      this.addComment();
    }
  }

  calculateAverage() {
    if (this.comments && this.comments.length > 0) {
      const total = this.comments.reduce((sum, comment) => sum + comment.rating, 0);
      this.ratingAverage = total / this.comments.length;
      this.cdr.detectChanges();
    }
  }

  get isDisabled(): boolean {
    return this.rating === 0;
  }

}
