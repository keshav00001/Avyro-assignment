import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { PermissionService } from '../services/permission.service';
import { User } from '../models/index';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-white shadow-md">
      <div class="max-w-6xl mx-auto px-4 py-4">
        <div class="flex justify-between items-center mb-4">
          <h1 class="text-2xl font-bold text-blue-600">RBAC System</h1>
          <div class="text-right">
            <p class="text-sm text-gray-600">
              Logged in as: <strong>{{ currentUser?.username }}</strong>
            </p>
            <button
              (click)="logout()"
              class="text-sm text-red-600 hover:text-red-800 font-semibold mt-1"
            >
              Logout
            </button>
          </div>
        </div>

        <nav class="flex space-x-4 border-t border-gray-200 pt-4 flex-wrap">
          <a
            routerLink="/dashboard"
            routerLinkActive="border-b-2 border-blue-600"
            [routerLinkActiveOptions]="{ exact: true }"
            class="py-2 px-3 text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Dashboard
          </a>

          <a
            *ngIf="hasPageAccess('users')"
            routerLink="/users"
            routerLinkActive="border-b-2 border-blue-600"
            [routerLinkActiveOptions]="{ exact: true }"
            class="py-2 px-3 text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Users
          </a>

          <a
            *ngIf="hasPageAccess('roles')"
            routerLink="/roles"
            routerLinkActive="border-b-2 border-blue-600"
            [routerLinkActiveOptions]="{ exact: true }"
            class="py-2 px-3 text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Roles
          </a>
        </nav>
      </div>
    </header>
  `,
  styles: [],
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private permissionService: PermissionService
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
  }

  hasPageAccess(pageId: string): boolean {
    return this.permissionService.hasPageAccess(pageId);
  }

  logout() {
    this.authService.logout();
    window.location.href = '/login';
  }
}
