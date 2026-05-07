import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  relayState: string;
  roles: string[];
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

  login(options?: { onError?: () => void }): void {
    this.http.get<{ redirectUrl: string }>(`${environment.apiUrl}/api/Saml/login`).subscribe({
      next: ({ redirectUrl }) => (window.location.href = redirectUrl),
      error: () => options?.onError?.(),
    });
  }

  handleCallback(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    this.currentUser.set(this.parseToken(token));
  }

  initFromStorage(): void {
    const token = this.getToken();
    if (!token) return;
    try {
      this.currentUser.set(this.parseToken(token));
    } catch {
      localStorage.removeItem(TOKEN_KEY);
    }
  }

  logout(): void {
    if (this.isBrowser) localStorage.removeItem(TOKEN_KEY);
    this.currentUser.set(null);
    window.location.reload();
  }

  private parseToken(token: string): UserProfile {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const roles = Array.isArray(payload.roles) ? payload.roles : payload.role ? [payload.role] : [];
    return {
      id: payload.sub,
      email: payload.email ?? payload.sub,
      name: payload.name ?? payload.unique_name ?? payload.email ?? payload.sub,
      relayState: payload.relay_state || '',
      roles,
    };
  }
}
