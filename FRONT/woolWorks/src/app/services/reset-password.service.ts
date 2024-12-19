import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environements/environment';
import { PasswordResetResponse } from '../models/ResetPasswordResponse.model';

@Injectable({
  providedIn: 'root'
})
export class ResetPasswordService {

  URL = environment.apiURL + "user";
  
  constructor(private http: HttpClient) {}

  requestPasswordReset(email: string) {    
    const params = new HttpParams().set('email', email);
    return this.http.post(this.URL + '/send/email', null, { params })
  }

  resetPassword(token: string, newPassword: string): Observable<PasswordResetResponse> {
    const params = new HttpParams()
    .set('token', token)
    .set('newPassword', newPassword);
    return this.http.post<{ message: string }>(this.URL + "/password/email",  null,  { 
      params 
    })
  }
}
