import { Component, ViewEncapsulation } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { Difficulty } from 'src/app/models/pattern/difficulty.model';
import { Pattern } from 'src/app/models/pattern/pattern.model';
import { TypePattern } from 'src/app/models/pattern/typePattern.model';
import { MyCustomPaginatorIntl } from 'src/app/services/paginator.service';
import { PatternService } from 'src/app/services/pattern.service';

@Component({
  selector: 'app-shared-page',
  templateUrl: './shared-page.component.html',
  styleUrls: ['./shared-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: MatPaginatorIntl, useClass: MyCustomPaginatorIntl }],
})
export class SharedPageComponent {
  private searchSubject = new Subject<string>();
  search = '';

  difficulty = '';
  patternType = '';

  patterns: Pattern[] = [];
  isLoading = false;
  totalPatterns = 0;
  patternsPerPage = 10;
  page = 0;
  currentPage = 0;
  pageCache: Map<
    number,
    { patterns: Pattern[]; totalPatterns: number; patternsPerPage: number }
  > = new Map();

  difficultiesValues = Object.keys(Difficulty);
  difficulties = Object.values(Difficulty);
  patternTypesValues = Object.keys(TypePattern);
  patternTypes = Object.values(TypePattern);

  constructor(private patternService: PatternService, private router: Router) {}

  ngOnInit() {
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((newSearch) => {
        this.search = newSearch;
        this.page = 0;
        this.getAllPatterns();
      });
    this.loadPatterns();
  }

  onSearchChange(newValue: string) {
    this.isLoading = true;
    this.searchSubject.next(newValue);
  }

  onDifficultyChange(newValue: string) {
    this.isLoading = true;
    this.page = 0;
    this.getAllPatterns();
  }

  onPatternTypeChange(newValue: string) {
    this.isLoading = true;
    this.page = 0;
    this.getAllPatterns();
  }

  retry() {
    this.getAllPatterns();
  }

  loadPatterns() {
    this.isLoading = true;
    const cachedData = this.pageCache.get(this.page);
    if (cachedData && cachedData.patternsPerPage === this.patternsPerPage) {
      this.patterns = cachedData.patterns;
      this.totalPatterns = cachedData.totalPatterns;
      this.isLoading = false;
    } else {
      this.getAllPatterns();
    }
  }

  onPageChange(event: any) {
    this.page = event.pageIndex;
    this.patternsPerPage = event.pageSize;
    const cachedData = this.pageCache.get(this.page);
    if (!cachedData || cachedData.patternsPerPage !== this.patternsPerPage) {
      this.loadPatterns();
    } else {
      this.patterns = cachedData.patterns;
    }
  }

  getAllPatterns() {
    this.patternService
      .getAllPatterns(this.page, this.patternsPerPage, this.search, this.patternType, this.difficulty)
      .subscribe((patterns) => {
        this.patterns = patterns.content;
        this.totalPatterns = patterns.totalElements;
        this.patternsPerPage = patterns.size;
        this.currentPage = patterns.number;
        this.isLoading = false;
        this.pageCache.set(this.page, {
          patterns: this.patterns,
          totalPatterns: this.totalPatterns,
          patternsPerPage: this.patternsPerPage,
        });
      });
  }

  clickPattern(idPattern: number) {
    this.router.navigate(['detail/shared'], {
      queryParams: {
        id: idPattern
      }
    });
  }

  goToAddPatternPage() {
    this.router.navigateByUrl('/add-pattern');
  }
}
