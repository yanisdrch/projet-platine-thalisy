import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthResponse } from '../models/AuthResponse.model';
import { environment } from 'src/environements/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) {}
  URL = environment.apiURL + "auth/";

  register(email: string, password: string, username: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.URL + 'register' , {
      username: username,
      email: email,
      password: password
    }).pipe(
      catchError(this.handleError)
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.URL + 'authenticate', {
      email: email,
      password: password
    }).pipe(
      catchError(this.handleError)
    );
  }

  addToken(token: string) {
    sessionStorage.setItem('access_token', token);
  }

  disconnect() {
    sessionStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }

  private handleError(error: any) {
    let errorMessage = '';
    if (error.status === 404) {
      errorMessage = 'error.login.404';
    } else if (error.status === 401) {
      errorMessage = 'error.login.401';
    } else if (error.status === 409) {
      errorMessage = 'error.subscribe.409';
    } else if (error.status === 400) {
      errorMessage = 'error.subscribe.400';
    }
    else {
      errorMessage = 'error.default';
    }
    return throwError(errorMessage);
  }

  getAuthorizationToken(): string {
    return sessionStorage.getItem('access_token') || '';
  }
}
