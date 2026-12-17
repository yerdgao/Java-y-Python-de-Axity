import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Customer } from '../../core/models/rentacar.models';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="page-head">
        <div>
          <h1>Gestión de Clientes</h1>
          <p>Administra el padrón de clientes autorizados para rentar vehículos.</p>
        </div>
      </div>

      <div *ngIf="message" class="alert-success">{{ message }}</div>
      <div *ngIf="error" class="alert-error">{{ error }}</div>

      <div class="two-cols">
        <div class="card form-card">
          <h3>{{ editingId ? 'Editar Cliente' : 'Registrar Nuevo Cliente' }}</h3>
          <form (ngSubmit)="saveCustomer()">
            <div class="form-group">
              <label>Nombre Completo</label>
              <input type="text" [(ngModel)]="form.fullName" name="fullName" placeholder="Nombre y apellidos" required />
            </div>

            <div class="form-group">
              <label>Dirección</label>
              <input type="text" [(ngModel)]="form.address" name="address" placeholder="Calle, número, colonia y ciudad" required />
            </div>

            <div class="form-group">
              <label>Fecha de Nacimiento</label>
              <input type="date" [(ngModel)]="form.birthDate" name="birthDate" required />
            </div>

            <div class="form-group">
              <label>Número Telefónico</label>
              <input type="text" [(ngModel)]="form.phone" name="phone" placeholder="10 dígitos" required />
            </div>

            <div class="btn-row">
              <button type="submit" class="btn-hertz">
                {{ editingId ? 'Actualizar Datos' : 'Guardar Cliente' }}
              </button>
              <button *ngIf="editingId" type="button" class="btn-outline" (click)="resetForm()">Cancelar</button>
            </div>
          </form>
        </div>

        <div class="card">
          <h3>Clientes Registrados ({{ customers.length }})</h3>
          <table>
            <thead>
              <tr>
                <th>Nombre Completo</th>
                <th>Dirección</th>
                <th>Fecha Nac.</th>
                <th>Teléfono</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let c of customers">
                <td><strong>{{ c.fullName }}</strong></td>
                <td>{{ c.address }}</td>
                <td>{{ c.birthDate }}</td>
                <td>{{ c.phone }}</td>
                <td>
                  <button class="btn-outline" (click)="editCustomer(c)">Editar</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-head { margin-bottom: 20px; }
    .page-head p { color: #5F6672; font-size: 14px; }
    .two-cols {
      display: grid;
      grid-template-columns: 360px 1fr;
      gap: 20px;
      align-items: start;
    }
    @media (max-width: 900px) {
      .two-cols { grid-template-columns: 1fr; }
    }
    .form-card { border-top: 4px solid #FFD100; }
    .form-card h3, .card h3 { margin-bottom: 14px; }
    .btn-row { display: flex; gap: 10px; }
  `]
})
export class CustomersComponent implements OnInit {
  customers: Customer[] = [];
  editingId: number | null = null;
  message = '';
  error = '';

  form: Customer = {
    fullName: '',
    address: '',
    birthDate: '',
    phone: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.api.getCustomers().subscribe(data => this.customers = data);
  }

  saveCustomer(): void {
    this.message = '';
    this.error = '';

    const request$ = this.editingId
      ? this.api.updateCustomer(this.editingId, this.form)
      : this.api.createCustomer(this.form);

    request$.subscribe({
      next: () => {
        this.message = this.editingId ? 'Cliente actualizado correctamente.' : 'Cliente registrado con éxito.';
        this.resetForm();
        this.loadCustomers();
      },
      error: (err) => this.error = err.error?.error || 'Error al guardar el cliente'
    });
  }

  editCustomer(c: Customer): void {
    this.editingId = c.id || null;
    this.form = { ...c };
  }

  resetForm(): void {
    this.editingId = null;
    this.form = { fullName: '', address: '', birthDate: '', phone: '' };
  }
}
