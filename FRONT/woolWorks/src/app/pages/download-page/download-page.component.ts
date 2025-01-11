import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';
import { PatternService } from 'src/app/services/pattern.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-download-page',
  templateUrl: './download-page.component.html',
  styleUrl: './download-page.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class DownloadPageComponent {
  patternName: string = '';
  defaultPatternName: string = '';
  generatePatternParams!: GeneratePatternParams;
  isLoading = false
  errorDisplayed : string = "no-name-error";

  constructor(
    private patternService: PatternService,
    private route: ActivatedRoute,
    private translateService: TranslateService
  ) {
    this.translateService.get('download.patternName').subscribe((data: string) => {
      this.defaultPatternName = data;
    });
  }

  ngOnInit() {
    const queryParams = this.route.snapshot.queryParams;
    this.generatePatternParams = Utils.mapQueryParamsToGeneratePatternParams(queryParams);
  }


  download() {
    this.isLoading = true;
    this.patternName = Utils.toFileName(this.patternName);
    this.generatePatternParams.name = this.patternName.trim() == '' ? this.defaultPatternName : this.patternName.trim()    
    this.patternService
      .generatePattern(this.generatePatternParams)
      .subscribe({
        next: (data) => {
          this.errorDisplayed = "no-name-error";
          Utils.downloadFile(data as Blob, `${this.generatePatternParams.name}.pdf`, 'application/pdf');
          this.isLoading = false;
        },
        error: (_error) => {
          this.errorDisplayed = "error";
          this.isLoading = false;
        },
      });
  }
}
