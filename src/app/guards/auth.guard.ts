import { Injectable } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { PermissionService } from '../services/permission.service';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state
) => {
  const authService = inject(AuthService);
  const permissionService = inject(PermissionService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  if (route.data && route.data['requiredRole']) {
    const requiredPermission = 'page-' + route.data['requiredRole'];
    if (!permissionService.hasPermission(requiredPermission)) {
      router.navigate(['/dashboard']);
      return false;
    }
  }

  return true;
};
