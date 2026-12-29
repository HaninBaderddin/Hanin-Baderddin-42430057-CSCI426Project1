
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminPanel from './AdminPanel/AdminPanel';
import { ProtectedRoute } from './ProtectedRoutes';
import { LoginPage } from './AdminPanel/Login';

import { EmployeeProvider } from './context/EmployeeContext';
import { CustomerProvider } from './context/CustomerContext';
import { PaymentProvider } from './context/PaymentContext';
import { OrderProvider } from './context/OrderContext';

import { RestaurantProvider } from './context/RestaurantContext';
import { OrderTypeProvider } from './context/OrderTypeContex';
import { CartProvider } from './context/CartContext';

import { Home } from './Pages/Home';
import { Layout } from './Components/Layout';
import { Cart } from './Pages/Cart';
import Checkout from './Pages/Checkout';

function AdminProviders({ children }) {
    return (
        <EmployeeProvider>
            <CustomerProvider>
                <PaymentProvider>
                    <OrderProvider>
                        {children}
                    </OrderProvider>
                </PaymentProvider>
            </CustomerProvider>
        </EmployeeProvider>
    );
}

function App() {
    return (
        <BrowserRouter>
            <RestaurantProvider>
                <OrderTypeProvider>
                    <CartProvider>
                        <Routes>
                            <Route element={<Layout />}>
                                <Route path="/login" element={<LoginPage />} />

                                <Route
                                    path="/admin"
                                    element={
                                        <ProtectedRoute>
                                            <AdminProviders>
                                                <AdminPanel />
                                            </AdminProviders>
                                        </ProtectedRoute>
                                    }
                                />

                                <Route path="/" element={<Home />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/checkout" element={<Checkout />} />
                            </Route>
                        </Routes>
                    </CartProvider>
                </OrderTypeProvider>
            </RestaurantProvider>
        </BrowserRouter>
    );
}

export default App;
