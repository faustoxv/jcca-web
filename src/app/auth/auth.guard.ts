import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export type AppRole = 'admin' | string;

/**
 * Guards a route behind authentication and optional role requirements.
 * Pass required roles; admin always passes regardless of declared roles.
 * Call with no args (or empty array) to require only authentication.
 */
export function roleGuard(...requiredRoles: AppRole[]): CanActivateFn {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.isAuthenticated()) {
      return router.createUrlTree(['/login']);
    }

    if (requiredRoles.length === 0) {
      return true;
    }

    const user = auth.currentUser();
    if (!user) {
      return router.createUrlTree(['/login']);
    }

    const userRoles = user.roles.map((r) => r.toLowerCase());

    if (userRoles.includes('admin')) {
      return true;
    }

    const hasRole = requiredRoles.some((r) => userRoles.includes(r.toLowerCase()));
    return hasRole || router.createUrlTree(['/dashboard']);
  };
}

export const authGuard = roleGuard();

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated() ? router.createUrlTree(['/dashboard']) : true;
};
