import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-auth-callback',
  template: `<p>Authenticating...</p>`,
})
export class AuthCallbackComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  async ngOnInit(): Promise<void> {
    const token = this.route.snapshot.queryParamMap.get('token') ?? '';

    if (!token) {
      this.router.navigate(['/login'], { queryParams: { error: 'no_token' } });
      return;
    }

    try {
      this.authService.handleCallback(token);
      await firstValueFrom(this.authService.getAuthUserData());
      this.router.navigateByUrl('/dashboard');
    } catch {
      this.router.navigate(['/login'], { queryParams: { error: 'auth_failed' } });
    }
  }
}
