import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Pattern } from 'src/app/models/pattern/pattern.model';
import { PatternService } from 'src/app/services/pattern.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-detail-shared-pattern',
  templateUrl: './detail-shared-pattern.component.html',
  styleUrl: './detail-shared-pattern.component.scss'
})
export class DetailSharedPatternComponent {
  idPattern!: number
  pattern!: Pattern;
  imageUrl: string | undefined;
  isLoading = false;

  constructor(private patternService: PatternService, private route: ActivatedRoute, private snackBarService: SnackBarService) { }

  ngOnInit() {
    this.isLoading = true;
    this.idPattern = Number(this.route.snapshot.queryParamMap.get('id')) ?? '';
    this.patternService.getPatternById(this.idPattern).subscribe((pattern: Pattern) => {
      this.pattern = pattern;
      this.imageUrl = pattern.imageUrl;
      this.isLoading = false;
    });
  }


  downloadPattern() {
    if (this.pattern.pdfUrl) {
      window.open(this.pattern.pdfUrl, '_blank');
    } else {
      this.snackBarService.openSnackBarError('error.download');
    }
  }

}
