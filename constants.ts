import { User, Product, Order, Role, OrderStatus, InvoiceSettings } from './types';

export const USERS: User[] = [
  { id: 'user-1', employeeId: 'admin', name: 'المدير', role: Role.ADMIN, password: 'adminpassword' },
  { id: 'user-2', employeeId: 'ahmed', name: 'أحمد محمود', role: Role.EMPLOYEE, password: 'password123', commissionRate: 5 },
  { id: 'user-3', employeeId: 'fatima', name: 'فاطمة علي', role: Role.EMPLOYEE, password: 'password123', commissionRate: 7 },
  { id: 'user-4', employeeId: 'sara', name: 'سارة إبراهيم', role: Role.EMPLOYEE, password: 'password123', commissionRate: 5 },
];

export const PRODUCTS: Product[] = [
  { id: 'prod-1', name: 'كريم أساس', price: 150, description: 'كريم أساس خافي للعيوب يدوم 24 ساعة.' },
  { id: 'prod-2', name: 'أحمر شفاه', price: 75, description: 'أحمر شفاه سائل بلمسة نهائية مطفية.' },
  { id: 'prod-3', name: 'ماسكارا', price: 90, description: 'ماسكارا مكثفة ومطولة للرموش.' },
  { id: 'prod-4', name: 'باليت ظلال عيون', price: 220, description: 'مجموعة ظلال عيون تحتوي على 12 لونًا متنوعًا.' },
  { id: 'prod-5', name: 'عطر نسائي', price: 350, description: 'عطر زهري فاخر بسعة 100 مل.' },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'order-1',
    employeeId: 'user-2',
    items: [{ product: PRODUCTS[0], quantity: 2, priceAtTime: 150 }],
    gifts: [],
    totalPrice: 300,
    status: OrderStatus.SUCCESSFUL,
    createdAt: new Date('2023-10-26T10:00:00Z'),
    customerName: 'عميل 1',
    customerPhone: '0123456789',
    governorate: 'القاهرة',
    address: '123 شارع المثال، مدينة نصر'
  },
  {
    id: 'order-2',
    employeeId: 'user-3',
    items: [{ product: PRODUCTS[2], quantity: 1, priceAtTime: 90 }],
    gifts: [],
    totalPrice: 90,
    status: OrderStatus.SUCCESSFUL,
    createdAt: new Date('2023-10-26T12:30:00Z'),
    customerName: 'عميل 2',
    customerPhone: '01122334455',
    governorate: 'الجيزة',
    address: '456 ميدان التحرير، الدقي'
  },
  {
    id: 'order-3',
    employeeId: 'user-2',
    items: [{ product: PRODUCTS[1], quantity: 3, priceAtTime: 75 }],
    gifts: [],
    totalPrice: 225,
    status: OrderStatus.CANCELED,
    createdAt: new Date('2023-10-27T09:00:00Z'),
    customerName: 'عميل 3',
    customerPhone: '01098765432',
    governorate: 'الاسكندرية',
    address: '789 كورنيش النيل، سموحة'
  },
    {
    id: 'order-4',
    employeeId: 'user-4',
    items: [{ product: PRODUCTS[4], quantity: 1, priceAtTime: 350 }],
    gifts: [PRODUCTS[1]],
    totalPrice: 350,
    status: OrderStatus.SUCCESSFUL,
    createdAt: new Date('2023-10-28T14:00:00Z'),
    customerName: 'عميل 4',
    customerPhone: '01555667788',
    governorate: 'القاهرة',
    address: '10 شارع التسعين، التجمع الخامس'
  },
  {
    id: 'order-5',
    employeeId: 'user-3',
    items: [
        { product: PRODUCTS[3], quantity: 1, priceAtTime: 220 },
        { product: PRODUCTS[2], quantity: 1, priceAtTime: 90 }
    ],
    gifts: [],
    totalPrice: 310,
    status: OrderStatus.PENDING,
    createdAt: new Date('2023-10-29T11:00:00Z'),
    customerName: 'عميل جديد',
    customerPhone: '01212121212',
    governorate: 'اسيوط',
    address: 'شارع الجامعة'
  }
];

export const INITIAL_INVOICE_SETTINGS: InvoiceSettings = {
    companyName: 'SERVIQ Cosmetics',
    companyAddress: '123 شارع الجمال، القاهرة، مصر',
    companyPhone: '01001234567',
    logoUrl: null,
    showEmployeeName: true,
    accentColor: '#6D28D9', // purple-700
    fontFamily: "'Cairo', sans-serif",
    template: 'classic',
};