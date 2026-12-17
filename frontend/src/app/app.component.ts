import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ApiService } from './core/services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header *ngIf="api.isLoggedIn()" class="hertz-navbar">
      <div class="nav-inner">
        <div class="brand-box" routerLink="/dashboard">
          <span class="hertz-logo">Hertz</span>
          <span class="hertz-sub">SISTEMA DE SUCURSAL</span>
        </div>

        <nav class="nav-links">
          <a routerLink="/dashboard" routerLinkActive="active">Reportes y Panel</a>
          <a routerLink="/vehicles" routerLinkActive="active">Flotilla</a>
          <a routerLink="/customers" routerLinkActive="active">Clientes</a>
          <a routerLink="/rentals" routerLinkActive="active">Rentas y Devoluciones</a>
        </nav>

        <div class="user-box">
          <span class="emp-badge">{{ api.getCurrentUser()?.fullName }} ({{ api.getCurrentUser()?.role }})</span>
          <button class="btn-logout" (click)="logout()">Salir</button>
        </div>
      </div>
    </header>

    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .hertz-navbar {
      background-color: #111111;
      color: #FFFFFF;
      border-bottom: 4px solid #FFD100;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .nav-inner {
      max-width: 1220px;
      margin: 0 auto;
      padding: 0 20px;
      height: 68px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand-box {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
    }
    .hertz-logo {
      background-color: #FFD100;
      color: #111111;
      font-weight: 800;
      font-style: italic;
      font-size: 24px;
      padding: 2px 12px;
      border-radius: 4px;
      letter-spacing: -0.5px;
    }
    .hertz-sub {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #FFD100;
    }
    .nav-links {
      display: flex;
      gap: 8px;
    }
    .nav-links a {
      color: #E5E7EB;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      padding: 8px 14px;
      border-radius: 6px;
      transition: all 0.2s;
    }
    .nav-links a:hover, .nav-links a.active {
      background-color: #FFD100;
      color: #111111;
    }
    .user-box {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .emp-badge {
      font-size: 12px;
      color: #D1D5DB;
    }
    .btn-logout {
      background: transparent;
      border: 1px solid #FFD100;
      color: #FFD100;
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 700;
      font-size: 12px;
    }
    .btn-logout:hover {
      background: #FFD100;
      color: #111111;
    }
  `]
})
export class AppComponent {
  constructor(public api: ApiService, private router: Router) {}

  logout(): void {
    this.api.logout();
    this.router.navigate(['/login']);
  }
}
