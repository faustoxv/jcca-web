import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AppRole, AuthService } from './auth.service';

export function roleGuard(minimumRole?: AppRole): CanActivateFn {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.isAuthenticated()) {
      return router.createUrlTree(['/login']);
    }

    if (!minimumRole) return true;

    const checkRole = () => auth.hasRole(minimumRole) || router.createUrlTree(['/dashboard']);

    if (!auth.currentUser()) {
      return auth.getAuthUserData().pipe(
        map(() => checkRole()),
        catchError(() => of(router.createUrlTree(['/login']))),
      );
    }

    return checkRole();
  };
}

export const authGuard = roleGuard();

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated() ? router.createUrlTree(['/dashboard']) : true;
};
