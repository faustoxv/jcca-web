import { Component, inject } from '@angular/core';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class LoginComponent {
  private authService = inject(AuthService);
  protected readonly year = new Date().getFullYear();

  login(): void {
    this.authService.login();
  }
}
