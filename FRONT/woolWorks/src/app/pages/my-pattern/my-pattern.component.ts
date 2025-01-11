import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Pattern } from 'src/app/models/pattern/pattern.model';
import { User } from 'src/app/models/User.model';
import { PatternService } from 'src/app/services/pattern.service';
import { UserService } from 'src/app/services/user.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-my-pattern',
  templateUrl: './my-pattern.component.html',
  styleUrl: './my-pattern.component.scss'
})
export class MyPatternComponent {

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
  isMyPattern = true;
  idUser!: number
  user!: User;

  constructor(private userService: UserService,
    private patternService: PatternService,
    private router: Router,
    private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.route.snapshot.routeConfig?.path === "my-pattern") {
      this.user = Utils.getUserFromLocalStorage();
      this.idUser = this.user.id;
      this.loadPatterns();
    } else {
      this.idUser = Number(this.route.snapshot.queryParamMap.get('idUser'));
      this.userService.getUserById(this.idUser).subscribe((user: User) => {
        this.isMyPattern = false;
        this.user = user;
        this.loadPatterns();
      });
    }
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
      .getPatternByUserId(this.idUser, this.page, this.patternsPerPage, "")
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

  retry() {
    this.getAllPatterns();
  }

  goToAddPage() {
    this.router.navigate(['add-pattern']);
  }

  goToPageParameter() {
    this.router.navigate(['profile'])
  }
}
