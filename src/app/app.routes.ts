import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './pages/login';
import { DashboardComponent } from './pages/dashboard';
import { UsersComponent } from './pages/users';
import { RolesComponent } from './pages/roles';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    data: { requiredRole: 'dashboard' },
  },
  {
    path: 'users',
    component: UsersComponent,
    canActivate: [authGuard],
    data: { requiredRole: 'users' },
  },
  {
    path: 'roles',
    component: RolesComponent,
    canActivate: [authGuard],
    data: { requiredRole: 'roles' },
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
];
