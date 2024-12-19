import { TestBed } from '@angular/core/testing';
import { MyCustomPaginatorIntl } from './paginator.service';


describe('MyCustomPaginatorIntl', () => {
  let service: MyCustomPaginatorIntl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MyCustomPaginatorIntl]
    });

    service = TestBed.inject(MyCustomPaginatorIntl);
  });
  
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

});
