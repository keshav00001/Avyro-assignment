import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, Role, AuthState } from '../models/index';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private authState = new BehaviorSubject<AuthState>({
    user: null,
    isAuthenticated: false,
    role: null,
  });

  public auth$ = this.authState.asObservable();

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth() {
    const savedUser = localStorage.getItem('currentUser');
    const savedRole = localStorage.getItem('currentRole');

    if (savedUser && savedRole) {
      const user = JSON.parse(savedUser);
      const role = JSON.parse(savedRole);
      this.authState.next({
        user,
        isAuthenticated: true,
        role,
      });
    }
  }

  login(username: string, password: string): boolean {
    const dummyUsers: User[] = [
      {
        id: '1',
        username: 'admin',
        password: 'admin123',
        email: 'admin@example.com',
        roleId: 'admin-role',
      },
      {
        id: '2',
        username: 'user',
        password: 'user123',
        email: 'user@example.com',
        roleId: 'user-role',
      },
    ];

    const user = dummyUsers.find(
      (u) => u.username === username && u.password === password
    );
    if (!user) {
      return false;
    }

    const userRole = this.getUserRole(user.roleId);
    if (!userRole) {
      return false;
    }

    user.role = userRole;

    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('currentRole', JSON.stringify(userRole));

    this.authState.next({
      user,
      isAuthenticated: true,
      role: userRole,
    });

    return true;
  }

  logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentRole');
    this.authState.next({
      user: null,
      isAuthenticated: false,
      role: null,
    });
  }

  getCurrentUser(): User | null {
    return this.authState.getValue().user;
  }

  getCurrentRole(): Role | null {
    return this.authState.getValue().role;
  }

  isAuthenticated(): boolean {
    return this.authState.getValue().isAuthenticated;
  }

  private getUserRole(roleId: string): Role | null {
    const roles = this.getAvailableRoles();
    return roles.find((r) => r.id === roleId) || null;
  }

  private getAvailableRoles(): Role[] {
    const storedRoles = localStorage.getItem('roles');
    if (storedRoles) {
      return JSON.parse(storedRoles);
    }
    return this.getDefaultRoles();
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
}
