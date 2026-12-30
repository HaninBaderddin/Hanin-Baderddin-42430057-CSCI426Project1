
import { useEffect, useState } from "react";

const API = "http://localhost:5002";

const DeliveryDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            const response = await fetch(`${API}/delivery/orders`, {
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load delivery orders.");
            }

            setOrders(data);
            setError("");
        } catch (err) {
            setError(err.message || "Failed to load delivery orders.");
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, status) => {
        try {
            const response = await fetch(
                `${API}/delivery/orders/${orderId}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ status })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Could not update order status.");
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

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#073f7080]">
                            SALT RESTAURANT
                        </p>

                        <h1 className="mt-2 text-3xl font-semibold text-[#073f70]">
                            Delivery Dashboard
                        </h1>

                        <p className="mt-2 text-sm text-[#073f7080]">
                            Manage your delivery orders and customer locations.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="rounded-lg border border-[#073f7020] px-5 py-2.5 text-sm text-[#073f70] transition hover:bg-[#073f7008]"
                    >
                        Refresh Orders
                    </button>
                </div>

                {/* Statistics */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#073f7015] bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Ready for Delivery
                        </p>

                        <p className="mt-2 text-3xl font-semibold text-[#073f70]">
                            {orders.filter(order => order.status === "Ready").length}
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#073f7015] bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Out for Delivery
                        </p>

                        <p className="mt-2 text-3xl font-semibold text-[#073f70]">
                            {orders.filter(order => order.status === "Out for Delivery").length}
                        </p>
                    </div>
                </div>

                {/* Orders */}
                <h2 className="mt-9 text-xl font-semibold text-[#073f70]">
                    Delivery Orders
                </h2>

                {loading ? (
                    <p className="mt-5 text-sm text-gray-500">
                        Loading orders...
                    </p>
                ) : error ? (
                    <p className="mt-5 text-sm text-red-600">
                        {error}
                    </p>
                ) : orders.length === 0 ? (
                    <div className="mt-5 rounded-xl border border-dashed border-[#073f7030] bg-white p-12 text-center">
                        <h3 className="font-semibold text-[#073f70]">
                            No delivery orders
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Ready delivery orders will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {orders.map(order => (
                            <div
                                key={order.order_id}
                                className="rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm"
                            >
                                {/* Order Header */}
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-xs text-gray-400">
                                            ORDER
                                        </p>

                                        <h3 className="text-xl font-semibold text-[#073f70]">
                                            #{order.order_id}
                                        </h3>
                                    </div>

                                    <span className="rounded-full bg-[#edf3f8] px-3 py-1 text-xs font-medium text-[#073f70]">
                                        {order.status}
                                    </span>
                                </div>

                                {/* Customer Information */}
                                <div className="mt-5 space-y-3 text-sm text-gray-600">
                                    <p>
                                        <strong>Customer:</strong>{" "}
                                        {order.first_name} {order.last_name}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {order.phone_number || "Not provided"}
                                    </p>

                                    <p>
                                        <strong>Order Type:</strong>{" "}
                                        {order.order_type}
                                    </p>

                                    <p>
                                        <strong>Date:</strong>{" "}
                                        {order.order_date
                                            ? new Date(order.order_date).toLocaleString()
                                            : "—"}
                                    </p>
                                </div>

                                {/* Delivery Address */}
                                <div className="mt-5 rounded-lg border border-[#073f7015] bg-[#f8f6ef] p-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-lg">📍</span>

                                        <p className="text-sm font-semibold text-[#073f70]">
                                            Delivery Location
                                        </p>
                                    </div>

                                    <p className="mt-2 break-words text-sm leading-relaxed text-gray-600">
                                        {order.address || "Address unavailable"}
                                    </p>

                                    {order.address && (
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.address)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#073f70] underline"
                                        >
                                            Open in Google Maps ↗
                                        </a>
                                    )}
                                </div>

                                {/* Status Button */}
                                <button
                                    onClick={() => updateStatus(
                                        order.order_id,
                                        order.status === "Ready"
                                            ? "Out for Delivery"
                                            : "Completed"
                                    )}
                                    className="mt-6 w-full rounded-lg bg-[#073f70] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#052f54]"
                                >
                                    {order.status === "Ready"
                                        ? "Start Delivery"
                                        : "Mark as Delivered"}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DeliveryDashboard;
