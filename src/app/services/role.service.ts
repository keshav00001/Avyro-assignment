import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Role, Permission } from '../models/index';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private roles$ = new BehaviorSubject<Role[]>([]);

  constructor() {
    this.loadRoles();
  }

  private loadRoles() {
    const storedRoles = localStorage.getItem('roles');
    if (storedRoles) {
      this.roles$.next(JSON.parse(storedRoles));
    } else {
      this.roles$.next(this.getDefaultRoles());
      this.saveRoles();
    }
  }

  getRoles(): Observable<Role[]> {
    return this.roles$.asObservable();
  }

  getRolesList(): Role[] {
    return this.roles$.getValue();
  }

  getRoleById(id: string): Role | undefined {
    return this.roles$.getValue().find((r) => r.id === id);
  }

  createRole(role: Role): void {
    const roles = this.roles$.getValue();
    roles.push(role);
    this.roles$.next(roles);
    this.saveRoles();
  }

  updateRole(role: Role): void {
    const roles = this.roles$.getValue();
    const index = roles.findIndex((r) => r.id === role.id);
    if (index !== -1) {
      roles[index] = role;
      this.roles$.next(roles);
      this.saveRoles();
    }
  }

  deleteRole(id: string): void {
    const roles = this.roles$.getValue();
    const filtered = roles.filter((r) => r.id !== id);
    this.roles$.next(filtered);
    this.saveRoles();
  }

  private saveRoles() {
    localStorage.setItem('roles', JSON.stringify(this.roles$.getValue()));
  }

  private getDefaultRoles(): Role[] {
    return [
      {
        id: 'admin-role',
        name: 'Admin',
        permissions: [
          { id: 'page-dashboard', name: 'Dashboard', category: 'page' },
          { id: 'page-users', name: 'Users', category: 'page' },
          { id: 'page-roles', name: 'Roles', category: 'page' },
          { id: 'feature-add-user', name: 'Add User', category: 'feature' },
          { id: 'feature-edit-user', name: 'Edit User', category: 'feature' },
          { id: 'feature-delete-user', name: 'Delete User', category: 'feature' },
          { id: 'feature-add-role', name: 'Add Role', category: 'feature' },
          { id: 'feature-edit-role', name: 'Edit Role', category: 'feature' },
          { id: 'feature-delete-role', name: 'Delete Role', category: 'feature' },
        ],
      },
      {
        id: 'user-role',
        name: 'User',
        permissions: [
          { id: 'page-dashboard', name: 'Dashboard', category: 'page' },
        ],
      },
    ];
  }

  getAvailablePermissions(): Permission[] {
    return [
      { id: 'page-dashboard', name: 'Dashboard', category: 'page' },
      { id: 'page-users', name: 'Users', category: 'page' },
      { id: 'page-roles', name: 'Roles', category: 'page' },
      { id: 'feature-add-user', name: 'Add User', category: 'feature' },
      { id: 'feature-edit-user', name: 'Edit User', category: 'feature' },
      { id: 'feature-delete-user', name: 'Delete User', category: 'feature' },
      { id: 'feature-add-role', name: 'Add Role', category: 'feature' },
      { id: 'feature-edit-role', name: 'Edit Role', category: 'feature' },
      { id: 'feature-delete-role', name: 'Delete Role', category: 'feature' },
    ];
  }
}
