export enum Role {
  ADMIN = 'admin',
  EMPLOYEE = 'employee',
}

export enum OrderStatus {
  SUCCESSFUL = 'ناجح',
  CANCELED = 'ملغي',
  PENDING = 'قيد التنفيذ',
}

export interface User {
  id: string;
  employeeId: string;
  name: string;
  role: Role;
  password: string;
  commissionRate?: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  promoPrice?: number;
  promoEndDate?: string;
}

export interface OrderItem {
    product: Product;
    quantity: number;
    priceAtTime: number; // Price of the single item at the time of order
}

export interface Order {
  id: string;
  employeeId: string;
  items: OrderItem[];
  gifts: Product[];
  totalPrice: number;
  status: OrderStatus;
  createdAt: Date;
  customerName: string;
  customerPhone: string;
  customerPhone2?: string;
  governorate: string;
  address: string;
}

export interface InvoiceSettings {
    companyName: string;
    companyAddress: string;
    companyPhone: string;
    logoUrl: string | null;
    showEmployeeName: boolean;
    accentColor: string;
    fontFamily: string;
    template: 'classic' | 'modern' | 'minimalist' | 'professional';
}