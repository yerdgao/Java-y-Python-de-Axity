import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthResponse, Customer, Rental, ReportSummary, Vehicle, VehicleCategory } from '../models/rentacar.models';

// Este servicio es el mensajero que lleva y trae datos entre Angular y Spring Boot
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  login(employeeNumber: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/auth/login`, { employeeNumber, password }).pipe(
      tap(res => {
        localStorage.setItem('rentacar_token', res.token);
        localStorage.setItem('rentacar_user', JSON.stringify(res));
      })
    );
  }

  logout(): void {
    localStorage.removeItem('rentacar_token');
    localStorage.removeItem('rentacar_user');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('rentacar_token');
  }

  getCurrentUser(): AuthResponse | null {
    const raw = localStorage.getItem('rentacar_user');
    return raw ? JSON.parse(raw) : null;
  }

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(`${this.baseUrl}/vehicles`);
  }

  getAvailableVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(`${this.baseUrl}/vehicles/available`);
  }

  getCategories(): Observable<VehicleCategory[]> {
    return this.http.get<VehicleCategory[]>(`${this.baseUrl}/vehicles/categories`);
  }

  createVehicle(vehicle: Vehicle): Observable<Vehicle> {
    return this.http.post<Vehicle>(`${this.baseUrl}/vehicles`, vehicle);
  }

  updateVehicleStatus(id: number, status: string): Observable<Vehicle> {
    return this.http.patch<Vehicle>(`${this.baseUrl}/vehicles/${id}/status`, { status });
  }

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}/customers`);
  }

  createCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(`${this.baseUrl}/customers`, customer);
  }

  updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/customers/${id}`, customer);
  }

  getRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals`);
  }

  getActiveRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseUrl}/rentals/active`);
  }

  createRental(payload: { customerId: number; vehicleId: number; startDate: string; endDate: string }): Observable<Rental> {
    return this.http.post<Rental>(`${this.baseUrl}/rentals`, payload);
  }

  returnVehicle(rentalId: number, payload: { hasMechanicalFailure: boolean; returnNotes: string }): Observable<Rental> {
    return this.http.post<Rental>(`${this.baseUrl}/rentals/${rentalId}/return`, payload);
  }

  getReportSummary(): Observable<ReportSummary> {
    return this.http.get<ReportSummary>(`${this.baseUrl}/reports/summary`);
  }
}
