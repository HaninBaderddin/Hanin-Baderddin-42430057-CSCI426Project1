import { useEffect, useState } from "react";

const API = "http://localhost:5002";

const WaiterDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            const response = await fetch(`${API}/waiter/orders`, {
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

    const completeOrder = async (orderId) => {
        try {
            const response = await fetch(
                `${API}/waiter/orders/${orderId}/complete`,
                {
                    method: "PATCH",
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to complete order.");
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
                            Waiter Dashboard
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Manage dine-in orders ready to be served.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="rounded-lg border border-[#073f7020] px-5 py-2.5 text-sm text-[#073f70] hover:bg-[#073f7008]"
                    >
                        Refresh Orders
                    </button>
                </div>

                {/* Statistics */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#073f7015] bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Ready to Serve
                        </p>

                        <p className="mt-2 text-3xl font-semibold text-[#073f70]">
                            {orders.length}
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#073f7015] bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Total Items
                        </p>

                        <p className="mt-2 text-3xl font-semibold text-[#073f70]">
                            {orders.reduce(
                                (total, order) =>
                                    total + order.items.reduce(
                                        (sum, item) => sum + Number(item.quantity),
                                        0
                                    ),
                                0
                            )}
                        </p>
                    </div>
                </div>

                {/* Orders */}
                <h2 className="mt-9 text-xl font-semibold text-[#073f70]">
                    Orders Ready to Serve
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
                            No orders to serve
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Dine-in orders marked Ready will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {orders.map(order => (
                            <div
                                key={order.order_id}
                                className="rounded-xl border border-[#073f7015] bg-white p-6 shadow-sm"
                            >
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
                                        Ready
                                    </span>
                                </div>

                                {/* Customer */}
                                <div className="mt-5 space-y-2 text-sm text-gray-600">
                                    <p>
                                        <strong>Customer:</strong>{" "}
                                        {order.first_name} {order.last_name}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {order.phone_number || "Not provided"}
                                    </p>

                                    <p>
                                        <strong>Table:</strong>{" "}
                                        {order.table_name || "Not assigned"}
                                    </p>

                                    <p>
                                        <strong>Time:</strong>{" "}
                                        {order.order_date
                                            ? new Date(order.order_date).toLocaleString()
                                            : "—"}
                                    </p>
                                </div>

                                {/* Items */}
                                <div className="mt-5 border-t border-gray-100 pt-4">
                                    <h4 className="text-sm font-semibold text-[#073f70]">
                                        Order Items
                                    </h4>

                                    <div className="mt-3 space-y-2">
                                        {order.items.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex justify-between text-sm text-gray-600"
                                            >
                                                <span>{item.name}</span>
                                                <span>× {item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Complete */}
                                <button
                                    onClick={() => completeOrder(order.order_id)}
                                    className="mt-6 w-full rounded-lg bg-[#073f70] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#052f54]"
                                >
                                    Mark as Served
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WaiterDashboard;