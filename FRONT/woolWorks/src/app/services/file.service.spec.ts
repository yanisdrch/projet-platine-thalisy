import { TestBed } from '@angular/core/testing';

import { FileService } from './file.service';
import { HttpTestingController, HttpClientTestingModule } from '@angular/common/http/testing';

describe('FileService', () => {
  let service: FileService;
  let httpMock: HttpTestingController;

   beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [FileService]
      });
  
      service = TestBed.inject(FileService);
      httpMock = TestBed.inject(HttpTestingController);
    });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
