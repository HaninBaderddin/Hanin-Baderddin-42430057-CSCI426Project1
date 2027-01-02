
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
import ChefDashboard from "./Chef/ChefDashboard";
import CashierDashboard from "./Cashier/CashierDashboard";
import DeliveryDashboard from "./Delivery/DeliveryDashboard";
import WaiterDashboard from "./Waiter/WaiterDashboard";
import { Feedback } from "./Pages/Feedback";
import { AboutUs } from "./Pages/AboutUs";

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
                                <Route
                                    path="/chef"
                                    element={
                                        <ProtectedRoute allowedRoles={["Chef"]}>
                                            <ChefDashboard />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/cashier"
                                    element={
                                        <ProtectedRoute allowedRoles={["Cashier"]}>
                                            <CashierDashboard />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/delivery"
                                    element={
                                        <ProtectedRoute allowedRoles={["Delivery Driver"]}>
                                            <DeliveryDashboard />
                                        </ProtectedRoute>
                                    }
                                />

                                <Route
                                    path="/waiter"
                                    element={
                                        <ProtectedRoute allowedRoles={["Waiter"]}>
                                            <WaiterDashboard />
                                        </ProtectedRoute>
                                    }
                                />

                                <Route path="/" element={<Home />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/checkout" element={<Checkout />} />
                                <Route path="/feedback" element={<Feedback />} />
                                <Route path="/about" element={<AboutUs />} />
                            </Route>
                        </Routes>
                    </CartProvider>
                </OrderTypeProvider>
            </RestaurantProvider>
        </BrowserRouter>
    );
}

export default App;
