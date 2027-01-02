
import { useEffect, useState } from "react";

const API = "http://localhost:5002";

const ChefDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            const response = await fetch(`${API}/chef/orders`, {
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load orders.");
            }

            setOrders(data);
            setError("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, status) => {
        try {
            const response = await fetch(
                `${API}/chef/orders/${orderId}/status`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Could not update order.");
            }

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

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#073f7080]">
                            SALT RESTAURANT
                        </p>
                        <h1 className="mt-2 text-3xl font-semibold text-[#073f70]">
                            Kitchen Dashboard
                        </h1>
                        <p className="mt-2 text-sm text-[#073f7080]">
                            Manage and prepare incoming orders.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="rounded-lg border border-[#073f7020] px-5 py-2.5 text-sm font-medium text-[#073f70] hover:bg-[#073f7008]"
                    >
                        Refresh Orders
                    </button>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[
                        {
                            label: "Active Orders",
                            value: orders.length
                        },
                        {
                            label: "Accepted",
                            value: orders.filter(o => o.status === "Accepted").length
                        },
                        {
                            label: "Preparing",
                            value: orders.filter(o => o.status === "Preparing").length
                        }
                    ].map((item) => (
                        <div key={item.label} className="rounded-xl border border-[#073f7015] bg-white p-5 shadow-sm">
                            <p className="text-sm text-[#073f7080]">{item.label}</p>
                            <p className="mt-2 text-3xl font-semibold text-[#073f70]">
                                {item.value}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-8">
                    <h2 className="text-xl font-semibold text-[#073f70]">
                        Kitchen Orders
                    </h2>

                    {loading ? (
                        <p className="mt-6 text-sm text-gray-500">Loading orders...</p>
                    ) : error ? (
                        <p className="mt-6 text-sm text-red-600">{error}</p>
                    ) : orders.length === 0 ? (
                        <div className="mt-5 rounded-xl border border-dashed border-[#073f7030] bg-white p-12 text-center">
                            <h3 className="font-semibold text-[#073f70]">
                                No active orders
                            </h3>
                            <p className="mt-2 text-sm text-gray-500">
                                New accepted orders will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {orders.map((order) => (
                                <div key={order.order_id} className="rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-xs text-gray-400">ORDER</p>
                                            <h3 className="text-xl font-semibold text-[#073f70]">
                                                #{order.order_id}
                                            </h3>
                                        </div>
                                        <span className="rounded-full bg-[#edf3f8] px-3 py-1 text-xs font-medium text-[#073f70]">
                                            {order.status}
                                        </span>
                                    </div>

                                    <div className="mt-5 space-y-2 text-sm text-gray-600">
                                        <p>
                                            <strong>Customer:</strong>{" "}
                                            {order.first_name} {order.last_name}
                                        </p>
                                        <p>
                                            <strong>Type:</strong> {order.order_type}
                                        </p>
                                        {order.table_name && (
                                            <p><strong>Table:</strong> {order.table_name}</p>
                                        )}
                                    </div>

                                    <div className="mt-5 border-t border-gray-100 pt-4">
                                        <p className="mb-3 text-sm font-semibold text-[#073f70]">
                                            Order Items
                                        </p>
                                        {order.items?.map((item, index) => (
                                            <div key={index} className="flex justify-between py-1 text-sm text-gray-600">
                                                <span>{item.name}</span>
                                                <span>× {item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => updateStatus(
                                            order.order_id,
                                            order.status === "Accepted"
                                                ? "Preparing"
                                                : order.order_type?.toLowerCase() === "pickup"
                                                    ? "Completed"
                                                    : "Ready"
                                        )}
                                        className="mt-6 w-full rounded-lg bg-[#073f70] px-4 py-3 text-sm font-medium text-white hover:bg-[#052f54]"
                                    >
                                        {order.status === "Accepted"
                                            ? "Start Preparing"
                                            : order.order_type?.toLowerCase() === "pickup"
                                                ? "Mark as Completed"
                                                : "Mark as Ready"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChefDashboard;
