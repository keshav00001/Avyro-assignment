import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/index';
import { RoleService } from './role.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users$ = new BehaviorSubject<User[]>([]);

  constructor(private roleService: RoleService) {
    this.loadUsers();
  }

  private loadUsers() {
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      const users = JSON.parse(storedUsers);
      this.enrichUsersWithRoles(users);
      this.users$.next(users);
    } else {
      const defaultUsers = this.getDefaultUsers();
      this.enrichUsersWithRoles(defaultUsers);
      this.users$.next(defaultUsers);
      this.saveUsers();
    }
  }

  private enrichUsersWithRoles(users: User[]) {
    users.forEach((user) => {
      user.role = this.roleService.getRoleById(user.roleId);
    });
  }

  getUsers(): Observable<User[]> {
    return this.users$.asObservable();
  }

  getUsersList(): User[] {
    return this.users$.getValue();
  }

  getUserById(id: string): User | undefined {
    return this.users$.getValue().find((u) => u.id === id);
  }

  createUser(user: User): void {
    const users = this.users$.getValue();
    user.id = this.generateId();
    user.role = this.roleService.getRoleById(user.roleId);
    users.push(user);
    this.users$.next(users);
    this.saveUsers();
  }

  updateUser(user: User): void {
    const users = this.users$.getValue();
    const index = users.findIndex((u) => u.id === user.id);
    if (index !== -1) {
      user.role = this.roleService.getRoleById(user.roleId);
      users[index] = user;
      this.users$.next(users);
      this.saveUsers();
    }
  }

  deleteUser(id: string): void {
    const users = this.users$.getValue();
    const filtered = users.filter((u) => u.id !== id);
    this.users$.next(filtered);
    this.saveUsers();
  }

  private saveUsers() {
    const users = this.users$.getValue().map((u) => ({
      id: u.id,
      username: u.username,
      password: u.password,
      email: u.email,
      roleId: u.roleId,
    }));
    localStorage.setItem('users', JSON.stringify(users));
  }

  private getDefaultUsers(): User[] {
    return [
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
  }

  private generateId(): string {
    return 'user_' + Date.now() + Math.random().toString(36).substr(2, 9);
  }
}
