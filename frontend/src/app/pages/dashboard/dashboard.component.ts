import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { ReportSummary } from '../../core/models/rentacar.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="hero-strip">
      <div class="container hero-flex">
        <div>
          <span class="tag-yellow">PANEL OPERATIVO Y REPORTES</span>
          <h1>Bienvenido, {{ api.getCurrentUser()?.fullName }}</h1>
          <p>Consulta la disponibilidad de la flotilla, rentas activas e historial general.</p>
        </div>
        <div class="hero-actions">
          <button class="btn-hertz" routerLink="/rentals">+ Nueva Renta</button>
          <button class="btn-dark" routerLink="/vehicles">Ver Flotilla</button>
        </div>
      </div>
    </div>

    <div class="container" *ngIf="report">
      <div class="kpi-grid">
        <div class="card kpi-card">
          <span class="kpi-label">Autos Disponibles</span>
          <strong class="kpi-value text-green">{{ report.availableVehiclesCount }}</strong>
          <small>Listos para entregar hoy</small>
        </div>

        <div class="card kpi-card">
          <span class="kpi-label">En Mantenimiento</span>
          <strong class="kpi-value text-orange">{{ report.maintenanceVehiclesCount }}</strong>
          <small>No disponibles para renta</small>
        </div>

        <div class="card kpi-card">
          <span class="kpi-label">Rentas Activas</span>
          <strong class="kpi-value text-blue">{{ report.activeRentalsCount }}</strong>
          <small>Vehículos actualmente en calle</small>
        </div>

        <div class="card kpi-card">
          <span class="kpi-label">Rentas Realizadas (Total)</span>
          <strong class="kpi-value">{{ report.totalRentals }}</strong>
          <small>Ingresos acumulados: \${{ report.totalRevenue | number:'1.2-2' }} MXN</small>
        </div>
      </div>

      <div class="card section-box">
        <div class="section-header">
          <h2>Reporte de Disponibilidad de Vehículos</h2>
          <a routerLink="/vehicles" class="link-action">Administrar flotilla →</a>
        </div>
        <table>
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Vehículo</th>
              <th>Placas</th>
              <th>Tarifa / Día</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let v of report.fleetStatus">
              <td><strong>{{ v.categoryName }}</strong></td>
              <td>{{ v.brand }} {{ v.model }} ({{ v.modelYear }})</td>
              <td>{{ v.plate }}</td>
              <td>\${{ v.dailyRate | number:'1.2-2' }} MXN</td>
              <td>
                <span class="badge"
                  [ngClass]="{
                    'badge-available': v.status === 'DISPONIBLE',
                    'badge-maintenance': v.status === 'EN_MANTENIMIENTO',
                    'badge-rented': v.status === 'RENTADO'
                  }">
                  {{ v.status === 'DISPONIBLE' ? 'Disponible' : (v.status === 'RENTADO' ? 'Rentado' : 'En mantenimiento') }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card section-box">
        <div class="section-header">
          <h2>Reporte de Rentas Activas</h2>
          <a routerLink="/rentals" class="link-action">Registrar devolución →</a>
        </div>
        <p *ngIf="report.activeRentals.length === 0" class="empty-msg">No hay rentas activas en este momento.</p>
        <table *ngIf="report.activeRentals.length > 0">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Cliente</th>
              <th>Vehículo</th>
              <th>Periodo</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let r of report.activeRentals">
              <td>#{{ r.id }}</td>
              <td>{{ r.customer.fullName }}</td>
              <td>{{ r.vehicle.brand }} {{ r.vehicle.model }} ({{ r.vehicle.plate }})</td>
              <td>{{ r.startDate }} al {{ r.endDate }}</td>
              <td><strong>\${{ r.totalAmount | number:'1.2-2' }} MXN</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="card section-box">
        <div class="section-header">
          <h2>Reporte General de Rentas Realizadas</h2>
        </div>
        <table>
          <thead>
            <tr>
              <th>Folio</th>
              <th>Cliente</th>
              <th>Vehículo</th>
              <th>Inicio / Fin</th>
              <th>Devolución Real</th>
              <th>Monto</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let r of report.allRentals">
              <td>#{{ r.id }}</td>
              <td>{{ r.customer.fullName }}</td>
              <td>{{ r.vehicle.brand }} {{ r.vehicle.model }}</td>
              <td>{{ r.startDate }} / {{ r.endDate }}</td>
              <td>{{ r.actualReturnDate || 'Pendiente' }}</td>
              <td>\${{ r.totalAmount | number:'1.2-2' }} MXN</td>
              <td>
                <span class="badge" [ngClass]="r.status === 'ACTIVA' ? 'badge-rented' : 'badge-available'">
                  {{ r.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .hero-strip {
      background: #111111;
      color: #FFFFFF;
      padding: 28px 0;
    }
    .hero-flex {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .tag-yellow {
      background: #FFD100;
      color: #111111;
      font-size: 11px;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 4px;
    }
    .hero-strip h1 {
      font-size: 26px;
      margin-top: 8px;
    }
    .hero-strip p {
      color: #D1D5DB;
      font-size: 14px;
    }
    .hero-actions {
      display: flex;
      gap: 12px;
    }
    .hero-actions .btn-dark {
      border: 1px solid #4B5563;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    .kpi-card {
      display: flex;
      flex-direction: column;
      border-top: 4px solid #FFD100;
    }
    .kpi-label {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      color: #5F6672;
    }
    .kpi-value {
      font-size: 32px;
      margin: 6px 0;
    }
    .text-green { color: #0D6E3D; }
    .text-orange { color: #B54708; }
    .text-blue { color: #1D4ED8; }
    .section-box {
      margin-bottom: 24px;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }
    .section-header h2 {
      font-size: 18px;
    }
    .link-action {
      color: #111111;
      font-weight: 700;
      font-size: 13px;
      text-decoration: none;
      background: #FFD100;
      padding: 6px 12px;
      border-radius: 4px;
    }
    .empty-msg {
      color: #5F6672;
      font-size: 14px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  report: ReportSummary | null = null;

  constructor(public api: ApiService) {}

  ngOnInit(): void {
    this.api.getReportSummary().subscribe({
      next: (data) => this.report = data
    });
  }
}
