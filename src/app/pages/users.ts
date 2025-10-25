import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { UserService } from '../services/user.service';
import { RoleService } from '../services/role.service';
import { PermissionService } from '../services/permission.service';
import { User, Role } from '../models/index';
import { HasPermissionDirective } from '../directives/has-permission.directive';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HasPermissionDirective],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div class="max-w-6xl mx-auto px-4 py-12">
        <div class="bg-white rounded-lg shadow-lg p-8">
          <div class="flex justify-between items-center mb-8">
            <h1 class="text-3xl font-bold text-gray-900">User Management</h1>
            <button
              *appHasPermission="'feature-add-user'"
              (click)="toggleAddForm()"
              class="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              {{ showAddForm ? '✕ Cancel' : '+ Add New User' }}
            </button>
          </div>

          <div *ngIf="showAddForm" class="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Add New User</h2>
            <form [formGroup]="userForm" (ngSubmit)="addUser()" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    formControlName="username"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter username"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    formControlName="email"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter email"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    formControlName="password"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter password"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select
                    formControlName="roleId"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="">Select Role</option>
                    <option
                      *ngFor="let role of roles"
                      [value]="role.id"
                    >
                      {{ role.name }}
                    </option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                [disabled]="userForm.invalid"
                class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Save User
              </button>
            </form>
          </div>

          <div class="mt-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Users List</h2>
            <div class="overflow-x-auto">
              <table class="w-full border-collapse">
                <thead>
                  <tr class="bg-gray-100 border-b-2 border-gray-300">
                    <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Username
                    </th>
                    <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Email
                    </th>
                    <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Role
                    </th>
                    <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    *ngFor="let user of users"
                    class="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td class="px-6 py-4 text-gray-900 font-medium">
                      {{ user.username }}
                    </td>
                    <td class="px-6 py-4 text-gray-600">{{ user.email }}</td>
                    <td class="px-6 py-4">
                      <span class="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {{ user.role?.name || 'N/A' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 space-x-2">
                      <button
                        *appHasPermission="'feature-edit-user'"
                        (click)="editUser(user)"
                        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-3 rounded text-sm transition"
                      >
                        Edit
                      </button>
                      <button
                        *appHasPermission="'feature-delete-user'"
                        (click)="deleteUser(user.id)"
                        class="bg-red-600 hover:bg-red-700 text-white font-semibold py-1 px-3 rounded text-sm transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div *ngIf="users.length === 0" class="text-center py-8 text-gray-600">
              No users found
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  roles: Role[] = [];
  userForm: FormGroup;
  showAddForm = false;

  constructor(
    private userService: UserService,
    private roleService: RoleService,
    private fb: FormBuilder,
    public permissionService: PermissionService
  ) {
    this.userForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      roleId: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.loadUsers();
    this.loadRoles();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((users) => {
      this.users = users;
    });
  }

  loadRoles() {
    this.roleService.getRoles().subscribe((roles) => {
      this.roles = roles;
    });
  }

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.userForm.reset();
    }
  }

  addUser() {
    if (this.userForm.invalid) return;

    const newUser: User = {
      id: '',
      ...this.userForm.value,
    };

    this.userService.createUser(newUser);
    this.userForm.reset();
    this.showAddForm = false;
    alert('User added successfully!');
  }

  editUser(user: User) {
    alert('Edit functionality not fully implemented in this demo');
  }

  deleteUser(id: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id);
      alert('User deleted successfully!');
    }
  }
}
