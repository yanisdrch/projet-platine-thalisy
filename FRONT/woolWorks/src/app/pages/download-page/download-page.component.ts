import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { BeanieParams } from 'src/app/models/pattern/BeanieParams.model';
import { SweaterParams } from 'src/app/models/pattern/SweaterParams.model';
import { PatternService } from 'src/app/services/pattern.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-download-page',
  templateUrl: './download-page.component.html',
  styleUrl: './download-page.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class DownloadPageComponent {
  patternName: string = '';
  defaultPatternName: string = '';
  generatePatternParams!: SweaterParams | BeanieParams;
  isLoading = false;
  errorDisplayed: string = 'no-name-error';

  constructor(
    private patternService: PatternService,
    private route: ActivatedRoute,
    private translateService: TranslateService
  ) {
    this.translateService
      .get('download.patternName')
      .subscribe((data: string) => {
        this.defaultPatternName = data;
      });
  }

  ngOnInit() {
    const queryParams = this.route.snapshot.queryParams;
    var type = this.route.snapshot.queryParamMap.get('type');
    if (type == 'sweater') {
      this.generatePatternParams =
        Utils.mapQuerySweaterParamsToGeneratePatternParams(queryParams);
    } else if (type == 'beanie') {
      this.generatePatternParams =
        Utils.mapQueryBeanieParamsToGeneratePatternParams(queryParams);
    }
  }

  download() {
    this.isLoading = true;
    this.patternName = Utils.toFileName(this.patternName);
    this.generatePatternParams.name =
      this.patternName.trim() == ''
        ? this.defaultPatternName
        : this.patternName.trim();
    if (this.generatePatternParams.type == 'sweater') {
      this.patternService
        .generateSweaterPattern(this.generatePatternParams)
        .subscribe({
          next: (data) => {
            this.errorDisplayed = 'no-name-error';
            Utils.downloadFile(
              data as Blob,
              `${this.generatePatternParams.name}.pdf`,
              'application/pdf'
            );
            this.isLoading = false;
          },
          error: (error) => {
            this.errorDisplayed = 'error';
            this.isLoading = false;
          },
        });
    } else if (this.generatePatternParams.type == 'beanie') {
      this.patternService
        .generateBeaniePattern(this.generatePatternParams)
        .subscribe({
          next: (data) => {
            this.errorDisplayed = 'no-name-error';
            Utils.downloadFile(
              data as Blob,
              `${this.generatePatternParams.name}.pdf`,
              'application/pdf'
            );
            this.isLoading = false;
          },
          error: (_error) => {
            this.errorDisplayed = 'error';
            this.isLoading = false;
          },
        });
    }
  }
}
