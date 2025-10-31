import React, { useState } from 'react';
import { User, Product, Order, Role, OrderStatus, InvoiceSettings } from './types';
import { USERS, PRODUCTS, INITIAL_ORDERS, INITIAL_INVOICE_SETTINGS } from './constants';
import AdminDashboard from './components/AdminDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import Chatbot from './components/Chatbot';
import { ServiqLogo } from './components/icons';

const LoginScreen: React.FC<{ onLogin: (employeeId: string, password: string) => void }> = ({ onLogin }) => {
    const [employeeId, setEmployeeId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!employeeId || !password) {
            setError('الرجاء إدخال رقم الموظف وكلمة المرور.');
            return;
        }
        setError('');
        onLogin(employeeId, password);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 p-4">
            <ServiqLogo className="text-6xl mb-8" color="white" />
            <div className="w-full max-w-sm bg-white rounded-lg shadow-xl p-6 animate-fade-in-up">
                <h2 className="text-xl font-semibold text-center text-gray-700 mb-6">تسجيل الدخول</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700">رقم الموظف (ID)</label>
                        <input
                            id="employeeId"
                            type="text"
                            value={employeeId}
                            onChange={(e) => setEmployeeId(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                            autoComplete="username"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">كلمة المرور</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                            autoComplete="current-password"
                        />
                    </div>
                    {error && <p className="text-sm text-red-600 text-center">{error}</p>}
                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-transform duration-200 hover:scale-105"
                        >
                            دخول
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(USERS);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [invoiceSettings, setInvoiceSettings] = useState<InvoiceSettings>(INITIAL_INVOICE_SETTINGS);


  const handleLogin = (employeeId: string, password: string) => {
    const user = users.find(u => u.employeeId.toLowerCase() === employeeId.toLowerCase().trim() && u.password === password);
    if (user) {
        setCurrentUser(user);
    } else {
        alert('رقم الموظف أو كلمة المرور غير صحيحة.');
    }
  };
  
  const handleLogout = () => {
      setCurrentUser(null);
  };

  const handleAddUser = (userData: Omit<User, 'id' | 'role'>) => {
    if (users.some(u => u.employeeId.toLowerCase() === userData.employeeId.toLowerCase())) {
        alert('رقم الموظف هذا مستخدم بالفعل.');
        return;
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name,
      employeeId: userData.employeeId,
      password: userData.password,
      commissionRate: userData.commissionRate || 0,
      role: Role.EMPLOYEE,
    };
    setUsers(prev => [...prev, newUser]);
  };

  const handleUpdateUser = (updatedUser: User) => {
    if (users.some(u => u.id !== updatedUser.id && u.employeeId.toLowerCase() === updatedUser.employeeId.toLowerCase())) {
        alert('رقم الموظف هذا مستخدم بالفعل من قبل موظف آخر.');
        return;
    }
    setUsers(prevUsers => prevUsers.map(user => user.id === updatedUser.id ? updatedUser : user));
  }
  
  const handleAddOrder = (orderData: Omit<Order, 'id' | 'employeeId' | 'createdAt' | 'status'>) => {
      if (!currentUser || currentUser.role !== Role.EMPLOYEE) return;
      
      const newOrder: Order = {
          ...orderData,
          id: `order-${Date.now()}`,
          employeeId: currentUser.id,
          createdAt: new Date(),
          status: OrderStatus.SUCCESSFUL // Default status for new orders
      }
      setOrders(prev => [...prev, newOrder]);
  }

  const handleUpdateOrder = (updatedOrder: Order) => {
    setOrders(prevOrders => prevOrders.map(order => order.id === updatedOrder.id ? updatedOrder : order));
  };


  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
        {currentUser.role === Role.ADMIN && (
            <AdminDashboard 
                currentUser={currentUser} 
                orders={orders} 
                users={users}
                products={products}
                invoiceSettings={invoiceSettings}
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                onUpdateProducts={setProducts}
                onSetInvoiceSettings={setInvoiceSettings}
                onUpdateOrder={handleUpdateOrder}
                onLogout={handleLogout}
            />
        )}
        {currentUser.role === Role.EMPLOYEE && (
            <EmployeeDashboard 
                currentUser={currentUser} 
                allOrders={orders} 
                users={users}
                products={products}
                invoiceSettings={invoiceSettings}
                onAddOrder={handleAddOrder}
                onLogout={handleLogout}
            />
        )}
        <Chatbot products={products} />
    </div>
  );
};

export default App;