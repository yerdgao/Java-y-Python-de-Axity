// Aquí definimos qué forma tienen los datos que recibimos del servidor Java

export interface AuthResponse {
  token: string;
  employeeNumber: string;
  fullName: string;
  role: string;
}

export interface VehicleCategory {
  id: number;
  name: string;
  description: string;
  dailyRate: number;
}

export interface Vehicle {
  id?: number;
  categoryId: number;
  categoryName?: string;
  dailyRate?: number;
  brand: string;
  model: string;
  plate: string;
  modelYear: number;
  features: string;
  status?: string;
  displayStatus?: string;
}

export interface Customer {
  id?: number;
  fullName: string;
  address: string;
  birthDate: string;
  phone: string;
}

export interface Rental {
  id: number;
  customer: Customer;
  vehicle: {
    id: number;
    brand: string;
    model: string;
    plate: string;
    status: string;
    category: VehicleCategory;
  };
  employee: {
    fullName: string;
    employeeNumber: string;
  };
  startDate: string;
  endDate: string;
  actualReturnDate?: string;
  totalAmount: number;
  status: string;
  returnNotes?: string;
}

export interface ReportSummary {
  totalRentals: number;
  activeRentalsCount: number;
  completedRentalsCount: number;
  availableVehiclesCount: number;
  rentedVehiclesCount: number;
  maintenanceVehiclesCount: number;
  totalRevenue: number;
  activeRentals: Rental[];
  allRentals: Rental[];
  fleetStatus: Vehicle[];
}
