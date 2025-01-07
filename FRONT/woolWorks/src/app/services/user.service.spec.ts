import { TestBed } from '@angular/core/testing';
import { UserService } from './user.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { User } from '../models/User.model';
import { UpdateRequest } from '../models/UpdateRequest.model';
import { environment } from 'src/environements/environment';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;
  const API_URL = environment.apiURL + 'user';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get current user', () => {
    const mockResponse: User = {
      id: 1,
      username: 'test',
      email: 'test@test.com',
      imageUrl: 'ahhh'

    };

    service.getCurrentUser().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle 404 error when getting current user', () => {
    service.getCurrentUser().subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.user.404')
    );

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });
  });

  it('should handle 401 error when getting current user', () => {
    service.getCurrentUser().subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.user.unauthorized')
    );

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
  });

  it('should handle default error when getting current user', () => {
    service.getCurrentUser().subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.default')
    );

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush('Internal Server Error', { status: 500, statusText: 'Internal Server Error' });
  });

  it('should update user', () => {
    const mockRequest: UpdateRequest = {
      username: 'newUsername',
      password: 'newPassword'
    };

    const mockResponse: User = {
      id: 1,
      username: 'newUsername',
      email: 'test@test.com',
      imageUrl: 'ahhh'
    };

    service.updateUser(mockRequest).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockRequest);
    req.flush(mockResponse);
  });

  it('should handle 404 error when updating user', () => {
    const mockRequest: UpdateRequest = {
      username: 'newUsername',
      password: 'newPassword'
    };

    service.updateUser(mockRequest).subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.user.404')
    );

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });
  });

  it('should handle 401 error when updating user', () => {
    const mockRequest: UpdateRequest = {
      username: 'newUsername',
      password: 'newPassword'
    };

    service.updateUser(mockRequest).subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.user.unauthorized')
    );

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
  });

  it('should handle default error when updating user', () => {
    const mockRequest: UpdateRequest = {
      username: 'newUsername',
      password: 'newPassword'
    };

    service.updateUser(mockRequest).subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.default')
    );

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('POST');
    req.flush('Server Error', { status: 500, statusText: 'Server Error' });
  });
});
