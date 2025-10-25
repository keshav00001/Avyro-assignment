import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { RoleService } from '../services/role.service';
import { Role, Permission } from '../models/index';
import { HasPermissionDirective } from '../directives/has-permission.directive';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HasPermissionDirective],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div class="max-w-6xl mx-auto px-4 py-12">
        <div class="bg-white rounded-lg shadow-lg p-8">
          <div class="flex justify-between items-center mb-8">
            <h1 class="text-3xl font-bold text-gray-900">Role Management</h1>
            <button
              *appHasPermission="'feature-add-role'"
              (click)="toggleAddForm()"
              class="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              {{ showAddForm ? '✕ Cancel' : '+ Add New Role' }}
            </button>
          </div>

          <div *ngIf="showAddForm" class="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Add New Role</h2>
            <form [formGroup]="roleForm" (ngSubmit)="addRole()" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Role Name
                </label>
                <input
                  type="text"
                  formControlName="name"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter role name"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-3">
                  Permissions
                </label>
                <div class="space-y-3 max-h-64 overflow-y-auto">
                  <div
                    *ngFor="let permission of availablePermissions"
                    class="flex items-center"
                  >
                    <input
                      type="checkbox"
                      [id]="permission.id"
                      [value]="permission.id"
                      (change)="togglePermission(permission)"
                      class="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <label
                      [for]="permission.id"
                      class="ml-2 text-sm text-gray-700 cursor-pointer"
                    >
                      {{ permission.name }}
                      <span class="text-xs text-gray-500">
                        ({{ permission.category }})
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                [disabled]="roleForm.invalid || selectedPermissions.length === 0"
                class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Save Role
              </button>
            </form>
          </div>

          <div class="mt-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4">Roles List</h2>
            <div class="space-y-4">
              <div
                *ngFor="let role of roles"
                class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
              >
                <div class="flex justify-between items-start mb-4">
                  <h3 class="text-lg font-bold text-gray-900">{{ role.name }}</h3>
                  <div class="space-x-2">
                    <button
                      *appHasPermission="'feature-edit-role'"
                      (click)="editRole(role)"
                      class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-3 rounded text-sm transition"
                    >
                      Edit
                    </button>
                    <button
                      *appHasPermission="'feature-delete-role'"
                      (click)="deleteRole(role.id)"
                      class="bg-red-600 hover:bg-red-700 text-white font-semibold py-1 px-3 rounded text-sm transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <div
                    *ngFor="let permission of role.permissions"
                    class="bg-blue-50 border border-blue-200 text-blue-800 px-3 py-2 rounded text-sm"
                  >
                    {{ permission.name }}
                  </div>
                </div>
                <p *ngIf="role.permissions.length === 0" class="text-gray-500 text-sm mt-2">
                  No permissions assigned
                </p>
              </div>
            </div>
            <div *ngIf="roles.length === 0" class="text-center py-8 text-gray-600">
              No roles found
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class RolesComponent implements OnInit {
  roles: Role[] = [];
  availablePermissions: Permission[] = [];
  selectedPermissions: Permission[] = [];
  roleForm: FormGroup;
  showAddForm = false;

  constructor(
    private roleService: RoleService,
    private fb: FormBuilder
  ) {
    this.roleForm = this.fb.group({
      name: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.loadRoles();
    this.loadPermissions();
  }

  loadRoles() {
    this.roleService.getRoles().subscribe((roles) => {
      this.roles = roles;
    });
  }

  loadPermissions() {
    this.availablePermissions = this.roleService.getAvailablePermissions();
  }

  togglePermission(permission: Permission) {
    const index = this.selectedPermissions.findIndex((p) => p.id === permission.id);
    if (index === -1) {
      this.selectedPermissions.push(permission);
    } else {
      this.selectedPermissions.splice(index, 1);
    }
  }

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.roleForm.reset();
      this.selectedPermissions = [];
    }
  }

  addRole() {
    if (this.roleForm.invalid || this.selectedPermissions.length === 0) return;

    const newRole: Role = {
      id: 'role_' + Date.now(),
      name: this.roleForm.get('name')?.value,
      permissions: this.selectedPermissions,
    };

    this.roleService.createRole(newRole);
    this.roleForm.reset();
    this.selectedPermissions = [];
    this.showAddForm = false;
    alert('Role created successfully!');
  }

  editRole(role: Role) {
    alert('Edit functionality not fully implemented in this demo');
  }

  deleteRole(id: string) {
    if (confirm('Are you sure you want to delete this role?')) {
      this.roleService.deleteRole(id);
      alert('Role deleted successfully!');
    }
  }
}
