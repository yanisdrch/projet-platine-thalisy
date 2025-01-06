import { TestBed } from '@angular/core/testing';

import { CommentService } from './comment.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('CommentService', () => {
  let service: CommentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
  TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [CommentService]
      });
      service = TestBed.inject(CommentService);
      httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve the comments by the pattern id', () => {
    service.getCommentsByPatternId(1).subscribe(response => {
      expect(response).toEqual([]);
    });

    const req = httpMock.expectOne(service.URL + '/1');
    expect(req.request.method).toBe('GET');
  });

  it('should add a comment', () => {
    const mockComment = {
      id: 1,
      description: 'test',
      rating: 1,
      user: {
        id: 1,
        username: 'test',
        email: '',
        imageUrl: "aaaa"
      },
    };

    const createdComment = {
      description: 'test',
      rating: 1,
    };

    service.addComment(1, createdComment).subscribe(response => {
      expect(response).toEqual(mockComment);
    });

    const req = httpMock.expectOne(service.URL + '/1');
    expect(req.request.method).toBe('PUT');

  });
});
