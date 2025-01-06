import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Comment } from 'src/app/models/comment/Comment.model';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-comment',
  templateUrl: './comment.component.html',
  styleUrl: './comment.component.scss'
})
export class CommentComponent {
  @Input() comment!: Comment;

  constructor(private router: Router) { }

  clickProfil(idUser: number) {
    if (Utils.getUserFromLocalStorage().id === idUser) {
      this.router.navigate(['my-pattern']);
    }
    else {
      this.router.navigate(['user-pattern'], {
        queryParams: {
          idUser: idUser
        }
      });
    }
  }
}
