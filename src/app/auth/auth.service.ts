import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { catchError, EMPTY, firstValueFrom, map, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export type PermissionType = 'Full' | 'None' | 'Read' | 'Creation' | 'Search' | 'Edition';

export type AppRole =
  | 'SystemAdministration'
  | 'Oversight'
  | 'ProgramLeadership'
  | 'Supervision'
  | 'Reporter';

export type LatitudinalAccessLevel = 'SystemWide' | 'ProgramBased' | 'SelfCreated';

const ROLE_HIERARCHY: AppRole[] = [
  'Reporter',
  'Supervision',
  'ProgramLeadership',
  'Oversight',
  'SystemAdministration',
];

export interface Permission {
  id: string;
  module: string;
  type: PermissionType;
  stage: string | null;
  section: string | null;
}

export interface AccessLevel {
  latitudinalAccessLevel: LatitudinalAccessLevel;
  longitudinalAccessLevel: {
    id: string;
    role: AppRole;
    permissions: Permission[];
  };
}

export interface UserProfile {
  accessToken: string;
  tokenType: string;
  expiresAtUtc: string;
  subject: string;
  name: string | null;
  email: string;
  relayState: string | null;
  accessLevel: AccessLevel;
}

const TOKEN_KEY = 'auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  readonly currentUser = signal<UserProfile | null>(null);

  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getUserRole(): AppRole | null {
    return this.currentUser()?.accessLevel?.longitudinalAccessLevel?.role ?? null;
  }

  getLatitudinalAccess(): LatitudinalAccessLevel | null {
    return this.currentUser()?.accessLevel?.latitudinalAccessLevel ?? null;
  }

  hasRole(minimumRole: AppRole): boolean {
    const userRole = this.getUserRole();
    if (!userRole) return false;
    return ROLE_HIERARCHY.indexOf(userRole) >= ROLE_HIERARCHY.indexOf(minimumRole);
  }

  hasModuleAccess(module: string, requiredType?: PermissionType): boolean {
    const permissions = this.currentUser()?.accessLevel?.longitudinalAccessLevel?.permissions ?? [];
    const permission = permissions.find((p) => p.module.toLowerCase() === module.toLowerCase());
    if (!permission || permission.type === 'None') return false;
    if (!requiredType || permission.type === 'Full') return true;
    return permission.type === requiredType;
  }

  login(options?: { onError?: () => void }): void {
    this.http.get<{ redirectUrl: string }>(`${environment.apiUrl}/api/Saml/login`).subscribe({
      next: ({ redirectUrl }) => (window.location.href = redirectUrl),
      error: () => options?.onError?.(),
    });
  }

  handleCallback(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  restoreSession(): Promise<void> {
    if (!this.isBrowser || !this.getToken()) return Promise.resolve();
    return firstValueFrom(
      this.getAuthUserData().pipe(
        catchError(() => {
          this.logout();
          return EMPTY;
        }),
        map(() => undefined),
      ),
    );
  }

  getAuthUserData(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${environment.apiUrl}/api/auth/me`).pipe(
      tap((user) => {
        this.currentUser.set(user);
        console.log(user);
        if (user.accessToken) {
          localStorage.setItem(TOKEN_KEY, user.accessToken);
        }
      }),
      map((user) => user),
    );
  }

  logout(): void {
    if (this.isBrowser) localStorage.removeItem(TOKEN_KEY);
    this.currentUser.set(null);
    window.location.reload();
  }
}
