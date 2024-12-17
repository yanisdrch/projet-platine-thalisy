import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { AuthResponse } from '../models/AuthResponse.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });
  
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have a register method', () => {
    const mockResponse: AuthResponse = {
      token: 'token'
    };

    service.register('test@test.com', 'password', 'test').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(service.URL + 'register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      username: 'test',
      email: 'test@test.com',
      password: 'password'
    });

    req.flush(mockResponse);  
  });

  it('should not register when 404 error', () => {
    service.register('test@test.com', 'password', 'test').subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.login.404')
    );
  
    const req = httpMock.expectOne(service.URL + 'register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      username: 'test',
      email: 'test@test.com',
      password: 'password'
    });
  
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });
  });

  it('should not register when 401 error', () => {
    service.register('test@test.com', 'password', 'test').subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.login.401')
    );
  
    const req = httpMock.expectOne(service.URL + 'register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      username: 'test',
      email: 'test@test.com',
      password: 'password'
    });
  
    req.flush('Not Found', { status: 401, statusText: 'Unauthorized' });
  });

  it('should not register when default error', () => {
    service.register('test@test.com', 'password', 'test').subscribe(
      _response => fail('expected an error'),
      error => expect(error).toEqual('error.default')
    );
  
    const req = httpMock.expectOne(service.URL + 'register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      username: 'test',
      email: 'test@test.com',
      password: 'password'
    });
  
    req.flush('Not Found', { status: 500, statusText: 'Internal Server Error' });
  });

  it('should have a login method', () => {
    const mockResponse: AuthResponse = {
      token: 'token'
    };

    service.login('test@test.com', 'password').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(service.URL + 'authenticate');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      email: 'test@test.com',
      password: 'password'
    });

    req.flush(mockResponse);  
  });

  it('should add token in session storage', () => {
    const token = 'token';
    spyOn(sessionStorage, 'setItem');
    service.addToken(token);
    expect(sessionStorage.setItem).toHaveBeenCalledWith('access_token', token);
  });

  it('should remove token in session storage', () => {
    spyOn(sessionStorage, 'removeItem');
    service.disconnect();
    expect(sessionStorage.removeItem).toHaveBeenCalledWith('access_token');
  });

  
});
