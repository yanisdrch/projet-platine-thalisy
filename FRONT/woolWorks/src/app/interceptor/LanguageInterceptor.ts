import { Injectable } from '@angular/core';
import { HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';

@Injectable()
export class LanguageInterceptor implements HttpInterceptor {

  constructor() {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {   
    let language = localStorage.getItem('language'); 
    if (!language) {
      language = 'en';
    }
    const authReq = req.clone({
        headers: req.headers
          .set('Accept-Language', `${language}`)
      });    
    return next.handle(authReq);
  }
}