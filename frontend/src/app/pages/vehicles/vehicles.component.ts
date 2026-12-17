import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Vehicle, VehicleCategory } from '../../core/models/rentacar.models';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="page-head">
        <div>
          <h1>Flotilla de Vehículos</h1>
          <p>Selecciona un auto disponible para iniciar renta o gestiona el estado de mantenimiento.</p>
        </div>
        <button class="btn-hertz" (click)="showForm = !showForm">
          {{ showForm ? 'Cerrar Formulario' : '+ Registrar Vehículo' }}
        </button>
      </div>

      <div *ngIf="message" class="alert-success">{{ message }}</div>
      <div *ngIf="error" class="alert-error">{{ error }}</div>

      <div *ngIf="showForm" class="card form-panel">
        <h3>Nuevo Vehículo en Flotilla</h3>
        <form (ngSubmit)="saveVehicle()" class="grid-form">
          <div class="form-group">
            <label>Categoría</label>
            <select [(ngModel)]="newVehicle.categoryId" name="categoryId" required>
              <option *ngFor="let c of categories" [ngValue]="c.id">
                {{ c.name }} (\${{ c.dailyRate }}/día)
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Marca</label>
            <input type="text" [(ngModel)]="newVehicle.brand" name="brand" placeholder="Ej. Nissan, Kia, Hyundai" required />
          </div>

          <div class="form-group">
            <label>Modelo</label>
            <input type="text" [(ngModel)]="newVehicle.model" name="model" placeholder="Ej. March, K3, Venue" required />
          </div>

          <div class="form-group">
            <label>Placas</label>
            <input type="text" [(ngModel)]="newVehicle.plate" name="plate" placeholder="ABC-123-D" required />
          </div>

          <div class="form-group">
            <label>Año</label>
            <input type="number" [(ngModel)]="newVehicle.modelYear" name="modelYear" required />
          </div>

          <div class="form-group">
            <label>Estado Inicial</label>
            <select [(ngModel)]="newVehicle.status" name="status">
              <option value="DISPONIBLE">Disponible</option>
              <option value="EN_MANTENIMIENTO">En mantenimiento</option>
            </select>
          </div>

          <div class="form-group full-col">
            <label>Características</label>
            <input type="text" [(ngModel)]="newVehicle.features" name="features" placeholder="Automático, A/C, 5 Pasajeros..." required />
          </div>

          <div class="full-col">
            <button type="submit" class="btn-hertz">Guardar Vehículo</button>
          </div>
        </form>
      </div>

      <div class="filter-bar">
        <button [class.active]="selectedCategory === 'ALL'" (click)="selectedCategory = 'ALL'">Todos ({{ vehicles.length }})</button>
        <button [class.active]="selectedCategory === 'Económico'" (click)="selectedCategory = 'Económico'">Económico (Nissan March)</button>
        <button [class.active]="selectedCategory === 'Sedán'" (click)="selectedCategory = 'Sedán'">Sedán (Kia K3)</button>
        <button [class.active]="selectedCategory === 'SUV'" (click)="selectedCategory = 'SUV'">SUV (Venue Hyundai)</button>
      </div>

      <div class="fleet-grid">
        <div class="card vehicle-card" *ngFor="let v of filteredVehicles()" [class.unavailable-card]="v.status !== 'DISPONIBLE'">
          <div class="card-top">
            <span class="cat-pill">{{ v.categoryName }}</span>
            <span class="badge"
              [ngClass]="{
                'badge-available': v.status === 'DISPONIBLE',
                'badge-maintenance': v.status !== 'DISPONIBLE'
              }">
              {{ v.status === 'DISPONIBLE' ? 'Disponible' : 'En mantenimiento' }}
            </span>
          </div>

          <div class="car-visual">
            <div class="car-plate">{{ v.plate }}</div>
            <div class="car-icon">🚗</div>
          </div>

          <h3>{{ v.brand }} {{ v.model }} <small>{{ v.modelYear }}</small></h3>
          <p class="features">{{ v.features }}</p>

          <div class="price-box">
            <span class="price-label">Tarifa por día</span>
            <strong class="price-amount">\${{ v.dailyRate | number:'1.2-2' }} <span>MXN</span></strong>
          </div>

          <div class="card-actions">
            <button class="btn-hertz" [disabled]="v.status !== 'DISPONIBLE'" (click)="goToRent(v)">
              {{ v.status === 'DISPONIBLE' ? 'Rentar Ahora' : 'En mantenimiento' }}
            </button>

            <button *ngIf="v.status === 'DISPONIBLE'" class="btn-outline" (click)="toggleMaintenance(v, 'EN_MANTENIMIENTO')">
              Mandar a mantenimiento
            </button>

            <button *ngIf="v.status === 'EN_MANTENIMIENTO'" class="btn-outline" (click)="toggleMaintenance(v, 'DISPONIBLE')">
              Habilitar auto
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 12px;
    }
    .page-head p {
      color: #5F6672;
      font-size: 14px;
    }
    .form-panel {
      margin-bottom: 24px;
      border-top: 4px solid #FFD100;
    }
    .form-panel h3 {
      margin-bottom: 14px;
    }
    .grid-form {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
    }
    .full-col {
      grid-column: 1 / -1;
    }
    .filter-bar {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .filter-bar button {
      background: #FFFFFF;
      border: 1.5px solid #E0E3E8;
      padding: 8px 16px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
    .filter-bar button.active {
      background: #111111;
      color: #FFD100;
      border-color: #111111;
    }
    .fleet-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 20px;
    }
    .vehicle-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.15s;
    }
    .unavailable-card {
      background: #FAFAFA;
      border-color: #E5E7EB;
    }
    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .cat-pill {
      background: #111111;
      color: #FFD100;
      font-size: 11px;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 4px;
      text-transform: uppercase;
    }
    .car-visual {
      background: linear-gradient(135deg, #F3F4F6, #E5E7EB);
      border-radius: 8px;
      padding: 18px;
      text-align: center;
      position: relative;
      margin-bottom: 14px;
    }
    .car-plate {
      position: absolute;
      top: 8px;
      right: 10px;
      background: #FFFFFF;
      border: 1px solid #D1D5DB;
      font-size: 11px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
    }
    .car-icon {
      font-size: 46px;
    }
    .vehicle-card h3 {
      font-size: 19px;
      margin-bottom: 6px;
    }
    .vehicle-card h3 small {
      color: #5F6672;
      font-weight: 600;
    }
    .features {
      font-size: 13px;
      color: #5F6672;
      margin-bottom: 16px;
    }
    .price-box {
      border-top: 1px solid #E0E3E8;
      border-bottom: 1px solid #E0E3E8;
      padding: 10px 0;
      margin-bottom: 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .price-label {
      font-size: 12px;
      color: #5F6672;
    }
    .price-amount {
      font-size: 20px;
      color: #111111;
    }
    .price-amount span {
      font-size: 12px;
      font-weight: 600;
    }
    .card-actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  `]
})
export class VehiclesComponent implements OnInit {
  vehicles: Vehicle[] = [];
  categories: VehicleCategory[] = [];
  selectedCategory = 'ALL';
  showForm = false;
  message = '';
  error = '';

  newVehicle: Vehicle = {
    categoryId: 1,
    brand: '',
    model: '',
    plate: '',
    modelYear: 2025,
    features: '',
    status: 'DISPONIBLE'
  };

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.api.getVehicles().subscribe(data => this.vehicles = data);
    this.api.getCategories().subscribe(data => {
      this.categories = data;
      if (data.length > 0) this.newVehicle.categoryId = data[0].id;
    });
  }

  filteredVehicles(): Vehicle[] {
    if (this.selectedCategory === 'ALL') return this.vehicles;
    return this.vehicles.filter(v => v.categoryName === this.selectedCategory);
  }

  saveVehicle(): void {
    this.error = '';
    this.message = '';
    this.api.createVehicle(this.newVehicle).subscribe({
      next: () => {
        this.message = 'Vehículo agregado correctamente a la flotilla.';
        this.showForm = false;
        this.loadData();
      },
      error: (err) => this.error = err.error?.error || 'Error al guardar el vehículo'
    });
  }

  toggleMaintenance(v: Vehicle, newStatus: string): void {
    if (!v.id) return;
    this.api.updateVehicleStatus(v.id, newStatus).subscribe({
      next: () => {
        this.message = `Estado actualizado para ${v.brand} ${v.model}.`;
        this.loadData();
      },
      error: (err) => this.error = err.error?.error || 'No se pudo cambiar el estado'
    });
  }

  goToRent(v: Vehicle): void {
    this.router.navigate(['/rentals'], { queryParams: { vehicleId: v.id } });
  }
}
