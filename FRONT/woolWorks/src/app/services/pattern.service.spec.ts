
import { TestBed } from '@angular/core/testing';
import { PatternService } from './pattern.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Difficulty } from '../models/pattern/difficulty.model';
import { TypePattern } from '../models/pattern/typePattern.model';
import { User } from '../models/User.model';
import { CreatePattern } from '../models/pattern/createPattern.model';
import { UpdatePattern } from '../models/pattern/updatePattern.model';

describe('PatternService', () => {
  let service: PatternService;
  let httpMock: HttpTestingController;

  const mockUser: User = {
    id: 1,
    username: 'mockUsername',
    email: 'mockEmail@example.com',
  };

  const mockPdfBlob = new Blob(
    [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
    { type: 'application/pdf' }
  );

  const mockImageBlob = new Blob(
    [new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d])],
    { type: 'application/png' }
  );

  const mockPattern = {
    id: 1,
    name: 'name',
    description: 'description',
    user: mockUser,
    pdf: mockPdfBlob,
    image: mockImageBlob,
    type: TypePattern.SWEATER,
    difficulty: Difficulty.BEGINNER
  };


  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PatternService]
    });
    service = TestBed.inject(PatternService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve the pattern by the id', () => {  
    service.getPatternById(1).subscribe(response => {
      expect(response).toEqual(mockPattern);
    });
  
    const req = httpMock.expectOne(service.URL + '/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockPattern);
  });

  it('should retrieve the patterns by the user id', () => {
    const mockPageResponse = {
      content: [mockPattern],
      totalElements: 1,
      totalPages: 1,
      size: 10,
      number: 0,
    };
  
    service.getPatternByUserId(1).subscribe(response => {
      expect(response.content).toEqual([mockPattern]);
    });
  
    const req = httpMock.expectOne(service.URL + '/user/1?page=0&size=10&search=');
    expect(req.request.method).toBe('GET');
  
    req.flush(mockPageResponse);
  });

  it('should retrieve all patterns', () => {
    const mockPageResponse = {
      content: [mockPattern],
      totalElements: 1,
      totalPages: 1,
      size: 10,
      number: 0,
    };
  
    service.getAllPatterns().subscribe(response => {
      expect(response.content).toEqual([mockPattern]);
    });

    const req = httpMock.expectOne(service.URL + '/all?page=0&size=10&search=&type=&difficulty=');
    expect(req.request.method).toBe('GET');

    req.flush(mockPageResponse);  
  });

  it('should delete a pattern', () => {
    service.deletePattern(1).subscribe(response => {
      expect(response).toBeUndefined();
    });

    const req = httpMock.expectOne(service.URL + '/1');
    expect(req.request.method).toBe('DELETE');
  });
});

