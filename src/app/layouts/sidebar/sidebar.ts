import { Component, computed, inject, signal } from '@angular/core';
import { NgClass, TitleCasePipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { LayoutService } from '../layout.service';

export interface NavItem {
  label: string;
  route: string;
  roles?: string[];
  iconUrl: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    route: '/dashboard',
    iconUrl: '/icons/dashboard-icon.svg',
  },
  {
    label: 'Incidents',
    route: '/incidents',
    iconUrl: '/icons/info-icon.svg',
  },
  {
    label: 'Investigations',
    route: '/investigations',
    iconUrl: '/icons/search-icon.svg',
  },
  {
    label: 'Directory',
    route: '/directory',
    roles: ['admin', 'supervisor'],
    iconUrl: '/icons/people-icon.svg',
  },
  {
    label: 'Configuration',
    route: '/configuration',
    roles: ['admin'],
    iconUrl: '/icons/gear-icon.svg',
  },
];

@Component({
  selector: 'app-sidebar',
  imports: [NgClass, RouterLink, RouterLinkActive, TitleCasePipe],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  protected authService = inject(AuthService);
  protected layout = inject(LayoutService);
  protected userMenuOpen = signal(false);

  protected navItems = computed(() => {
    const roles = (this.authService.currentUser()?.roles ?? []).map((r) => r.toLowerCase());
    const isAdmin = roles.includes('admin');
    return NAV_ITEMS.filter(
      (item) =>
        isAdmin ||
        !item.roles ||
        item.roles.length === 0 ||
        roles.some((r) => item.roles!.map((ir) => ir.toLowerCase()).includes(r)),
    );
  });

  get userInitials(): string {
    const name = this.authService.currentUser()?.name ?? '';
    return name
      .split(' ')
      .slice(0, 2)
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  }

  logout(): void {
    this.authService.logout();
  }
}
