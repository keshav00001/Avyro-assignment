import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { User } from '../models/index';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div class="max-w-4xl mx-auto px-4 py-12">
        <div class="bg-white rounded-lg shadow-lg p-8">
          <h1 class="text-4xl font-bold text-gray-900 mb-2">
            Welcome, {{ currentUser?.username }}!
          </h1>
          <p class="text-gray-600 mb-8">
            You are logged in as: <strong>{{ currentUser?.role?.name }}</strong>
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6">
              <h2 class="text-lg font-semibold text-blue-900 mb-4">
                Your Information
              </h2>
              <div class="space-y-2 text-blue-800">
                <p><strong>Username:</strong> {{ currentUser?.username }}</p>
                <p><strong>Email:</strong> {{ currentUser?.email }}</p>
                <p><strong>Role:</strong> {{ currentUser?.role?.name }}</p>
              </div>
            </div>

            <div class="bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200 rounded-lg p-6">
              <h2 class="text-lg font-semibold text-indigo-900 mb-4">
                Your Permissions
              </h2>
              <div class="space-y-1">
                <p
                  *ngFor="let permission of currentUser?.role?.permissions"
                  class="text-sm text-indigo-800"
                >
                  • {{ permission.name }}
                </p>
              </div>
            </div>
          </div>

          <div class="mt-8 p-6 bg-blue-50 border-l-4 border-blue-500 rounded">
            <h3 class="text-lg font-semibold text-blue-900 mb-2">Quick Guide</h3>
            <ul class="text-blue-800 space-y-1">
              <li>• Use the navigation menu to access pages you have permission to view</li>
              <li>• Buttons will only appear if you have permission to use them</li>
              <li>• Your role determines what you can see and do in the system</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
  }
}
