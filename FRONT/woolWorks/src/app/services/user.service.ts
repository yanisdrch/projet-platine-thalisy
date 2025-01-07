import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError, tap } from 'rxjs';
import { environment } from 'src/environements/environment';
import { UpdateRequest } from '../models/UpdateRequest.model';
import { User } from '../models/User.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private URL = environment.apiURL + "user";

  constructor(private http: HttpClient) { }

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(this.URL).pipe(
      catchError(this.handleError)
    );
  }

  updateUser(request: UpdateRequest): Observable<User> {
    return this.http.post<User>(this.URL, request).pipe(
      catchError(this.handleError)
    );
  }

  getUserById(idUser: number) {
    return this.http.get<User>(`${this.URL}/${idUser}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    let errorMessage = '';
    if (error.status === 404) {
      errorMessage = 'error.user.404';
    } else if (error.status === 401) {
      errorMessage = 'error.user.unauthorized';
    } else if (error.status === 400) {
      errorMessage = 'error.subscribe.400';
    } else {
      errorMessage = 'error.default';
    }
    return throwError(errorMessage);
  }
}