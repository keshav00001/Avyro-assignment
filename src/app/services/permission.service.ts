import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  constructor(private authService: AuthService) {}

  hasPermission(permissionId: string): boolean {
    const role = this.authService.getCurrentRole();
    if (!role) {
      return false;
    }

    return role.permissions.some((p) => p.id === permissionId);
  }

  hasPageAccess(pageId: string): boolean {
    return this.hasPermission(`page-${pageId}`);
  }

  hasFeatureAccess(featureId: string): boolean {
    return this.hasPermission(`feature-${featureId}`);
  }

  canAddUser(): boolean {
    return this.hasFeatureAccess('add-user');
  }

  canEditUser(): boolean {
    return this.hasFeatureAccess('edit-user');
  }

  canDeleteUser(): boolean {
    return this.hasFeatureAccess('delete-user');
  }

  canAddRole(): boolean {
    return this.hasFeatureAccess('add-role');
  }

  canEditRole(): boolean {
    return this.hasFeatureAccess('edit-role');
  }

  canDeleteRole(): boolean {
    return this.hasFeatureAccess('delete-role');
  }
}
