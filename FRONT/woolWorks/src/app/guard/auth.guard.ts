import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const router = inject(Router);
  const isLoggedIn = sessionStorage.getItem('access_token') !== null;  
  if (isLoggedIn && route.url.toString() === 'login') {
    router.navigate(['/home']);
    return false;
  }
  if (!isLoggedIn && route.url.toString() !== 'login') {
    router.navigate(['/login']);
    return false;
  }
  return true;
};