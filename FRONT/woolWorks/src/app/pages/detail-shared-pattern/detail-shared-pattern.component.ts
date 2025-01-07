import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Comment } from 'src/app/models/comment/Comment.model';
import { Pattern } from 'src/app/models/pattern/pattern.model';
import { CommentService } from 'src/app/services/comment.service';
import { PatternService } from 'src/app/services/pattern.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-detail-shared-pattern',
  templateUrl: './detail-shared-pattern.component.html',
  styleUrl: './detail-shared-pattern.component.scss'
})
export class DetailSharedPatternComponent {
  pattern!: Pattern;
  comments: Comment[] = [];
  imageUrl: string | undefined;
  isLoading = false;

  constructor(private patternService: PatternService, private route: ActivatedRoute, private snackBarService: SnackBarService, private commentService: CommentService, private router: Router) { }

  ngOnInit() {
    this.isLoading = true;
    const idPattern = Number(this.route.snapshot.queryParamMap.get('id')) ?? '';
    this.patternService.getPatternById(idPattern).subscribe((pattern: Pattern) => {
      this.pattern = pattern;
      this.imageUrl = pattern.imageUrl;
      this.commentService.getCommentsByPatternId(idPattern).subscribe((comments) => {
        this.comments = comments;
        this.isLoading = false;
      });
    });
  }


  downloadPattern() {
    if (this.pattern.pdfUrl) {
      window.open(this.pattern.pdfUrl, '_blank');
    } else {
      this.snackBarService.openSnackBarError('error.download');
    }
  }
  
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
