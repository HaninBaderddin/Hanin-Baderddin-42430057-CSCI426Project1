
import { useEffect, useState } from "react";

const API = "http://localhost:5002";

const CashierDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            const response = await fetch(`${API}/cashier/orders`, {
                credentials: "include"
            });
            const data = await response.json();

            if (!response.ok) throw new Error(data.message);

            setOrders(data);
            setError("");
        } catch (err) {
            setError(err.message || "Failed to load orders.");
        } finally {
            setLoading(false);
        }
    };

    const acceptOrder = async (orderId) => {
        try {
            const response = await fetch(
                `${API}/cashier/orders/${orderId}/accept`,
                {
                    method: "PATCH",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) throw new Error(data.message);

            fetchOrders();
        } catch (err) {
            alert(err.message);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-[#fffdf8] p-6 md:p-10">
            <div className="mx-auto max-w-7xl">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#073f7080]">
                    SALT RESTAURANT
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold text-[#073f70]">
                            Cashier Dashboard
                        </h1>
                        <p className="mt-2 text-sm text-[#073f7080]">
                            Review and accept incoming customer orders.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="rounded-lg border border-[#073f7020] px-5 py-2.5 text-sm text-[#073f70]"
                    >
                        Refresh Orders
                    </button>
                </div>

                <div className="mt-8 rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm">
                    <p className="text-sm text-[#073f7080]">Pending Orders</p>
                    <p className="mt-2 text-3xl font-semibold text-[#073f70]">
                        {orders.length}
                    </p>
                </div>

                <h2 className="mt-9 text-xl font-semibold text-[#073f70]">
                    Incoming Orders
                </h2>

                {loading ? (
                    <p className="mt-5 text-sm text-gray-500">Loading orders...</p>
                ) : error ? (
                    <p className="mt-5 text-sm text-red-600">{error}</p>
                ) : orders.length === 0 ? (
                    <div className="mt-5 rounded-xl border border-dashed border-[#073f7030] bg-white p-12 text-center">
                        <h3 className="font-semibold text-[#073f70]">
                            No pending orders
                        </h3>
                        <p className="mt-2 text-sm text-gray-500">
                            New customer orders will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {orders.map(order => (
                            <div
                                key={order.order_id}
                                className="rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm"
                            >
                                <div className="flex justify-between">
                                    <div>
                                        <p className="text-xs text-gray-400">ORDER</p>
                                        <h3 className="text-xl font-semibold text-[#073f70]">
                                            #{order.order_id}
                                        </h3>
                                    </div>
                                    <span className="h-fit rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">
                                        Pending
                                    </span>
                                </div>

                                <div className="mt-5 space-y-2 text-sm text-gray-600">
                                    <p><strong>Customer:</strong> {order.first_name} {order.last_name}</p>
                                    <p><strong>Phone:</strong> {order.phone_number}</p>
                                    <p><strong>Order type:</strong> {order.order_type}</p>
                                    <p>
                                        <strong>Date:</strong>{" "}
                                        {order.order_date
                                            ? new Date(order.order_date).toLocaleString()
                                            : "—"}
                                    </p>
                                    <p>
                                        <strong>Total:</strong>{" "}
                                        ${Number(order.total_amount).toFixed(2)}
                                    </p>

                                    <p>
                                        <strong>Payment method:</strong> {order.payment_method}
                                    </p>

                                    <p>
                                        <strong>Payment status:</strong>{" "}
                                        <span className="font-medium text-amber-600">
                                            {order.payment_status}
                                        </span>
                                    </p>
                                </div>

                                <button
                                    onClick={() => acceptOrder(order.order_id)}
                                   className="mt-6 w-full rounded-lg bg-green-700 px-4 py-3 text-sm font-medium text-white hover:bg-green-800"
                                >
                                    Accept Order & Record Cash
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CashierDashboard;
