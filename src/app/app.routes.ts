import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth/auth.guard';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { LoginComponent } from './pages/login/login';
import { AuthCallbackComponent } from './pages/auth-callback/auth-callback';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { IncidentFeedComponent } from './pages/incident-feed/incident-feed';
import { IncidentDetailComponent } from './pages/incident-detail/incident-detail';
import { ConfigurationComponent } from './pages/configuration/configuration';
import { ProgramsComponent } from './pages/configuration/programs/programs';
import { CategoriesComponent } from './pages/configuration/categories/categories';
import { DataElementsComponent } from './pages/configuration/data-elements/data-elements';
import { RollupTaxonomiesComponent } from './pages/configuration/rollup-taxonomies/rollup-taxonomies';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
      { path: 'auth/callback', component: AuthCallbackComponent },
    ],
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'incidents', component: IncidentFeedComponent },
      { path: 'incidents/:id', component: IncidentDetailComponent },
      {
        path: 'configuration',
        component: ConfigurationComponent,
        children: [
          { path: '', redirectTo: 'programs', pathMatch: 'full' },
          { path: 'programs', component: ProgramsComponent },
          { path: 'categories', component: CategoriesComponent },
          { path: 'data-elements', component: DataElementsComponent },
          { path: 'rollup-taxonomies', component: RollupTaxonomiesComponent },
        ],
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
