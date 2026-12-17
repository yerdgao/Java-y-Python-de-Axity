import { Component, ChangeDetectorRef } from '@angular/core';
//import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="hero-banner">
        <div class="logo-pill">Hertz</div>
        <h1>#TiempoDeViajar</h1>
        <p>Portal operativo de renta de vehículos en mostrador</p>
      </div>

      <div class="login-card card">
        <h2>Acceso de Empleados</h2>
        <p class="subtitle">Ingresa con tu número de empleado para administrar rentas y flotilla.</p>

        <div *ngIf="errorMessage" class="alert-error">{{ errorMessage }}</div>

        <form (ngSubmit)="onLogin()">
          <div class="form-group">
            <label>Número de Empleado</label>
            <input type="text" [(ngModel)]="employeeNumber" name="employeeNumber" placeholder="Ej. EMP-001" required />
          </div>

          <div class="form-group">
            <label>Contraseña</label>
            <input type="password" [(ngModel)]="password" name="password" placeholder="••••••••" required />
          </div>

          <button type="submit" class="btn-hertz full-btn" [disabled]="loading">
            {{ loading ? 'Verificando...' : 'Iniciar Sesión' }}
          </button>
        </form>

        <div class="hint-box">
          <strong>Acceso de prueba:</strong> EMP-001 / axity2026
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      min-height: 100vh;
      background: linear-gradient(180deg, #111111 45%, #F5F6F8 45%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .hero-banner {
      text-align: center;
      color: #FFFFFF;
      margin-bottom: 28px;
    }
    .logo-pill {
      display: inline-block;
      background: #FFD100;
      color: #111111;
      font-weight: 800;
      font-style: italic;
      font-size: 32px;
      padding: 4px 18px;
      border-radius: 6px;
      margin-bottom: 12px;
    }
    .hero-banner h1 {
      font-size: 28px;
      font-weight: 800;
      color: #FFD100;
    }
    .hero-banner p {
      color: #D1D5DB;
      font-size: 14px;
    }
    .login-card {
      width: 100%;
      max-width: 420px;
      border-top: 5px solid #FFD100;
    }
    .login-card h2 {
      font-size: 20px;
      margin-bottom: 4px;
    }
    .subtitle {
      font-size: 13px;
      color: #5F6672;
      margin-bottom: 18px;
    }
    .full-btn {
      width: 100%;
      margin-top: 8px;
    }
    .hint-box {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px dashed #E0E3E8;
      font-size: 12px;
      color: #5F6672;
      text-align: center;
    }
  `]
})
export class LoginComponent {
  employeeNumber = 'EMP-001';
  password = '';
  loading = false;
  errorMessage = '';

  //constructor(private api: ApiService, private router: Router) {}
  constructor(
  private api: ApiService,
  private router: Router,
  private cdr: ChangeDetectorRef
) {}

  onLogin(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api.login(this.employeeNumber, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.cdr.detectChanges();
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.error || 'No se pudo iniciar sesión. Intenta de nuevo.';
        this.cdr.detectChanges();
      }
    });
  }
}
