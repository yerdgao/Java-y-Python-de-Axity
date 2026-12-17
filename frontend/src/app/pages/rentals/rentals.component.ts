import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Customer, Rental, Vehicle } from '../../core/models/rentacar.models';

@Component({
  selector: 'app-rentals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="page-head">
        <h1>Operaciones de Renta y Devolución</h1>
        <p>Asigna un vehículo disponible a un cliente o registra la entrega al finalizar el periodo.</p>
      </div>

      <div *ngIf="message" class="alert-success">{{ message }}</div>
      <div *ngIf="error" class="alert-error">{{ error }}</div>

      <div class="card booking-bar">
        <h3>Registrar Nueva Renta</h3>
        <form (ngSubmit)="createRental()" class="booking-grid">
          <div class="form-group">
            <label>Cliente</label>
            <select [(ngModel)]="rentalForm.customerId" name="customerId" required>
              <option [ngValue]="0" disabled>-- Selecciona un cliente --</option>
              <option *ngFor="let c of customers" [ngValue]="c.id">
                {{ c.fullName }} (Tel: {{ c.phone }})
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Vehículo Disponible</label>
            <select [(ngModel)]="rentalForm.vehicleId" name="vehicleId" required>
              <option [ngValue]="0" disabled>-- Selecciona un auto --</option>
              <option *ngFor="let v of availableVehicles" [ngValue]="v.id">
                [{{ v.categoryName }}] {{ v.brand }} {{ v.model }} - {{ v.plate }} (\${{ v.dailyRate }}/día)
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Fecha de Inicio</label>
            <input type="date" [(ngModel)]="rentalForm.startDate" name="startDate" required />
          </div>

          <div class="form-group">
            <label>Fecha de Devolución</label>
            <input type="date" [(ngModel)]="rentalForm.endDate" name="endDate" required />
          </div>

          <div class="submit-box">
            <button type="submit" class="btn-hertz">Confirmar Renta</button>
          </div>
        </form>
      </div>

      <div *ngIf="returningRental" class="card return-modal">
        <h3>Registrar Devolución - Folio #{{ returningRental.id }}</h3>
        <p class="return-info">
          Vehículo: <strong>{{ returningRental.vehicle.brand }} {{ returningRental.vehicle.model }} ({{ returningRental.vehicle.plate }})</strong> |
          Cliente: <strong>{{ returningRental.customer.fullName }}</strong>
        </p>

        <div class="form-group">
          <label>Observaciones de recepción</label>
          <input type="text" [(ngModel)]="returnForm.returnNotes" placeholder="Estado de carrocería, nivel de gasolina, etc." />
        </div>

        <label class="checkbox-row">
          <input type="checkbox" [(ngModel)]="returnForm.hasMechanicalFailure" />
          <span><strong>Reportar falla mecánica</strong> (El vehículo pasará automáticamente a estado "En mantenimiento")</span>
        </label>

        <div class="btn-row">
          <button class="btn-hertz" (click)="confirmReturn()">Finalizar Devolución</button>
          <button class="btn-outline" (click)="returningRental = null">Cancelar</button>
        </div>
      </div>

      <div class="card">
        <h3>Rentas Activas en Curso ({{ activeRentals.length }})</h3>
        <p *ngIf="activeRentals.length === 0" class="empty-msg">No hay vehículos rentados actualmente.</p>

        <table *ngIf="activeRentals.length > 0">
          <thead>
            <tr>
              <th>Folio</th>
              <th>Cliente</th>
              <th>Categoría y Vehículo</th>
              <th>Placas</th>
              <th>Periodo</th>
              <th>Total</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let r of activeRentals">
              <td><strong>#{{ r.id }}</strong></td>
              <td>{{ r.customer.fullName }}</td>
              <td>{{ r.vehicle.category.name }} - {{ r.vehicle.brand }} {{ r.vehicle.model }}</td>
              <td>{{ r.vehicle.plate }}</td>
              <td>{{ r.startDate }} al {{ r.endDate }}</td>
              <td><strong>\${{ r.totalAmount | number:'1.2-2' }} MXN</strong></td>
              <td>
                <button class="btn-dark" (click)="openReturnPanel(r)">Registrar Devolución</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-head { margin-bottom: 20px; }
    .page-head p { color: #5F6672; font-size: 14px; }
    .booking-bar {
      border-top: 5px solid #FFD100;
      margin-bottom: 24px;
    }
    .booking-bar h3 { margin-bottom: 14px; }
    .booking-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
      align-items: end;
    }
    .submit-box { margin-bottom: 14px; }
    .submit-box button { width: 100%; }
    .return-modal {
      background: #FFFDF0;
      border: 2px solid #FFD100;
      margin-bottom: 24px;
    }
    .return-info {
      font-size: 14px;
      margin: 8px 0 14px 0;
    }
    .checkbox-row {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      margin-bottom: 16px;
      cursor: pointer;
    }
    .btn-row { display: flex; gap: 10px; }
    .card h3 { margin-bottom: 14px; }
    .empty-msg { color: #5F6672; font-size: 14px; }
  `]
})
export class RentalsComponent implements OnInit {
  customers: Customer[] = [];
  availableVehicles: Vehicle[] = [];
  activeRentals: Rental[] = [];

  returningRental: Rental | null = null;
  message = '';
  error = '';

  today = new Date().toISOString().split('T')[0];

  rentalForm = {
    customerId: 0,
    vehicleId: 0,
    startDate: this.today,
    endDate: this.today
  };

  returnForm = {
    hasMechanicalFailure: false,
    returnNotes: ''
  };

  constructor(private api: ApiService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.loadAll();
    const preselectedVehicle = this.route.snapshot.queryParamMap.get('vehicleId');
    if (preselectedVehicle) {
      this.rentalForm.vehicleId = Number(preselectedVehicle);
    }
  }

  loadAll(): void {
    this.api.getCustomers().subscribe(data => this.customers = data);
    this.api.getAvailableVehicles().subscribe(data => this.availableVehicles = data);
    this.api.getActiveRentals().subscribe(data => this.activeRentals = data);
  }

  createRental(): void {
    this.message = '';
    this.error = '';

    if (!this.rentalForm.customerId || !this.rentalForm.vehicleId) {
      this.error = 'Por favor selecciona un cliente y un vehículo disponible.';
      return;
    }

    this.api.createRental(this.rentalForm).subscribe({
      next: (created) => {
        this.message = `Renta #${created.id} registrada por $${created.totalAmount} MXN. El vehículo ahora está en uso.`;
        this.rentalForm.vehicleId = 0;
        this.loadAll();
      },
      error: (err) => this.error = err.error?.error || 'No se pudo registrar la renta'
    });
  }

  openReturnPanel(rental: Rental): void {
    this.returningRental = rental;
    this.returnForm = { hasMechanicalFailure: false, returnNotes: '' };
  }

  confirmReturn(): void {
    if (!this.returningRental) return;
    this.message = '';
    this.error = '';

    this.api.returnVehicle(this.returningRental.id, this.returnForm).subscribe({
      next: () => {
        this.message = this.returnForm.hasMechanicalFailure
          ? 'Devolución registrada. El vehículo pasó a estado "En mantenimiento" por falla mecánica.'
          : 'Devolución registrada. El vehículo vuelve a estar Disponible.';
        this.returningRental = null;
        this.loadAll();
      },
      error: (err) => this.error = err.error?.error || 'Error al registrar la devolución'
    });
  }
}
