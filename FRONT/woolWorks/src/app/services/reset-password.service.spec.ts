import { TestBed } from '@angular/core/testing';

import { ResetPasswordService } from './reset-password.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PasswordResetResponse } from '../models/ResetPasswordResponse.model';

describe('ResetPasswordService', () => {
  let service: ResetPasswordService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ResetPasswordService]
    });

    service = TestBed.inject(ResetPasswordService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });
  
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have a requestPasswordReset method', () => {
    const mockResponse: PasswordResetResponse = {
      message: 'change'
    };
    service.requestPasswordReset('email@gmail.com').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });
    const req = httpMock.expectOne(service.URL + '/send/email?email=email@gmail.com');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse); 
  })

  it('should have a resetPassword method', () => {
    const mockResponse: PasswordResetResponse = {
      message: 'change'
    };
    service.resetPassword('token', 'newpassword').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });
    const req = httpMock.expectOne(service.URL + '/password/email?token=token&newPassword=newpassword');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse); 
  })
})