import { Injectable } from '@angular/core';
import { HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { AuthService } from 'src/app/services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {    
    const authToken = this.auth.getAuthorizationToken();
    if (!authToken) {
      return next.handle(req);
    }
    const authReq = req.clone({
        headers: req.headers
          .set('Authorization', `Bearer ${authToken}`)
          .set('Accept', '*/*')
      });    
    return next.handle(authReq);
  }
}