import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, HeaderComponent],
  template: `
    <div class="min-h-screen bg-gray-100">
      <app-header *ngIf="isAuthenticated"></app-header>
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrl: './app.css',
})
export class App implements OnInit {
  isAuthenticated = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.auth$.subscribe((authState) => {
      this.isAuthenticated = authState.isAuthenticated;
    });
  }
}
