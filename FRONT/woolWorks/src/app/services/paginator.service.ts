import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { Subject } from 'rxjs';

@Injectable()
export class MyCustomPaginatorIntl implements MatPaginatorIntl {
  changes = new Subject<void>();
  firstPageLabel = $localize`:@@firstPageLabel:First page`;
  itemsPerPageLabel = $localize`:@@itemsPerPageLabel:Items per page:`;
  lastPageLabel = $localize`:@@lastPageLabel:Last page`;
  nextPageLabel = $localize`:@@nextPageLabel:Next page`;
  previousPageLabel = $localize`:@@previousPageLabel:Previous page`;

  getRangeLabel(page: number, pageSize: number, length: number): string {
    if (length === 0) {
      return $localize`:@@pageRangeLabelNoItems:Page 1 of 1`;
    }
    const amountPages = Math.ceil(length / pageSize);
    return $localize`:@@pageRangeLabel:Page ${page + 1} of ${amountPages}`;
  }
}
