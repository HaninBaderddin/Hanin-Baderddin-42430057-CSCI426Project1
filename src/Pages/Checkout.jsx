
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
    ArrowLeft,
    Utensils,
    ShoppingBag,
    Truck,
    Banknote,
    CheckCircle2,
} from "lucide-react";

const API_URL = "http://localhost:5002";
const DELIVERY_FEE = 4;

export default function Checkout() {
    const navigate = useNavigate();

    const {
        cartItems,
        total,
        itemCount,
        loading,
        fetchCart,
    } = useCart();

    const [orderType, setOrderType] = useState("Dine-in");
    const [tables, setTables] = useState([]);
    const [loadingTables, setLoadingTables] = useState(true);

    useEffect(() => {
        const fetchTables = async () => {
            try {
                const response = await fetch(`${API_URL}/getAvailableTables`);
                if (!response.ok) throw new Error("Failed to load tables");

                const data = await response.json();
                setTables(data);
            } catch (error) {
                console.error("FETCH TABLES ERROR:", error);
            } finally {
                setLoadingTables(false);
            }
        };

        fetchTables();
    }, []);

    const [formData, setFormData] = useState({
        tableNumber: "",
        firstName: "",
        lastName: "",
        phone: "",
        address: "",
        date: "",
        time: "",
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [orderNumber, setOrderNumber] = useState(null);
    const [orderStatus, setOrderStatus] = useState("");
    const [orderCompleted, setOrderCompleted] = useState(false);
    useEffect(() => {
        if (!success || !orderNumber) return;

        let active = true;

        const fetchOrderStatus = async () => {
            try {
                const response = await fetch(`${API_URL}/order-status`, {
                    credentials: "include",
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch order status.");
                }

                const data = await response.json();

                if (!active) return;

                setOrderStatus(data.status);
                setOrderCompleted(data.isCompleted);

            } catch (error) {
                console.error("ORDER TRACKING ERROR:", error);
            }
        };

        fetchOrderStatus();

        const interval = setInterval(fetchOrderStatus, 5000);

        return () => {
            active = false;
            clearInterval(interval);
        };
    }, [success, orderNumber]);

    const subtotal = Number(total) || 0;
    const deliveryFee = orderType === "Delivery" ? DELIVERY_FEE : 0;
    const finalTotal = subtotal + deliveryFee;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleOrderTypeChange = (type) => {
        setOrderType(type);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!cartItems.length) {
            setError("Your cart is empty.");
            return;
        }

        // Validate customer information for all order types.
        if (
            !formData.firstName.trim() ||
            !formData.lastName.trim() ||
            !formData.phone.trim()
        ) {
            setError("Please complete your contact information.");
            return;
        }

        // Dine-in requires a table number.
        if (orderType === "Dine-in" && !formData.tableNumber.trim()) {
            setError("Please enter your table number.");
            return;
        }

        // Pickup and Delivery require a future date and time.
        if (orderType === "Pickup" || orderType === "Delivery") {
            if (!formData.date || !formData.time) {
                setError("Please select your date and time.");
                return;
            }

            const selectedDateTime = new Date(
                `${formData.date}T${formData.time}`
            );

            if (selectedDateTime <= new Date()) {
                setError("Please select a future date and time.");
                return;
            }
        }

        // Delivery requires an address.
        if (orderType === "Delivery" && !formData.address.trim()) {
            setError("Please enter your delivery address.");
            return;
        }

        const orderData = {
            orderType,
            paymentMethod: "Cash",

            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            phone: formData.phone.trim(),

            ...(orderType === "Dine-in"
                ? {
                    tableNumber: formData.tableNumber.trim(),
                }
                : {
                    date: formData.date,
                    time: formData.time,
                }),

            ...(orderType === "Delivery"
                ? {
                    address: formData.address.trim(),
                }
                : {}),
        };

        try {
            setSubmitting(true);

            const response = await fetch(`${API_URL}/checkout`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || data.message || "Unable to place your order."
                );
            }

            setOrderNumber(data.orderId || data.order?.ID || null);
            setSuccess(true);

            // Refresh the cart after the backend clears the session cart.
            await fetchCart();

        } catch (err) {
            console.error("CHECKOUT ERROR:", err);
            setError(
                err.message || "Something went wrong. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#fffdf8] text-[#073f70]">
                Loading your cart...
            </div>
        );
    }

    if (success) {
        return (
            <div className="min-h-screen bg-[#fffdf8] flex items-center justify-center px-5">
                <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-3xl mx-auto mb-5">
                        ✓
                    </div>

                    <h1 className="text-2xl font-bold text-[#073f70] mb-3">
                        Order Placed!
                    </h1>

                    <p className="text-gray-600 mb-4">
                        Thank you for choosing SALT. Your order has been
                        successfully submitted.
                    </p>

                    {orderNumber && (
                        <p className="font-semibold text-[#073f70] mb-5">
                            Order number: #{orderNumber}
                        </p>
                    )}
                    {!orderCompleted ? (
                        <div className="bg-blue-50 rounded-lg p-4 mb-5">
                            <p className="text-sm text-gray-600 mb-2">
                                Order Status
                            </p>
                            <p className="font-semibold text-[#073f70]">
                                {orderStatus || "Checking..."}
                            </p>
                        </div>
                    ) : (
                        <p className="text-green-700 font-semibold mb-5">
                            Your order has been completed.
                        </p>
                    )}

                    <p className="text-sm text-gray-500 mb-6">
                        Payment method: Cash
                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="w-full bg-[#073f70] hover:bg-[#052f55] text-white py-3 rounded-lg font-semibold transition"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    if (!cartItems.length) {
        return (
            <div className="min-h-screen bg-[#fffdf8] flex flex-col items-center justify-center px-5 text-center">
                <div className="text-5xl mb-4">🛍️</div>

                <h1 className="text-2xl font-bold text-[#073f70] mb-2">
                    Your Cart is Empty
                </h1>

                <p className="text-gray-500 mb-6">
                    Add some delicious dishes before checking out.
                </p>

                <button
                    onClick={() => navigate("/menu")}
                    className="bg-[#073f70] text-white px-7 py-3 rounded-lg hover:bg-[#052f55] transition"
                >
                    Explore Our Menu
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fffdf8] py-10 px-4 sm:px-8">

            {/* Page Header */}
            <div className="max-w-6xl mx-auto mb-10">

                {/* Back Button */}
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 px-5 py-2.5
    bg-[#fffdf8] border border-[#e5e1d6]
    rounded-full text-[#073f70] font-medium text-sm
    hover:bg-[#f0ede4] hover:border-[#073f70]
    transition-all duration-200"
                >
                    <ArrowLeft size={17} strokeWidth={2} />
                    Back
                </button>

                <div className="text-center">
                    {/* <p className="text-gray-500">
                        Almost there
                    </p> */}

                    <h1 className="text-4xl font-bold text-[#073f70] mt-2">
                        Checkout
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Complete your order and enjoy your SALT experience.
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
            >

                {/* Checkout Form */}
                <div className="lg:col-span-2 space-y-7">

                    {/* Order Type */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                        <h2 className="text-xl font-bold text-[#073f70] mb-2">
                            How would you like your order?
                        </h2>

                        <p className="text-gray-500 text-sm mb-6">
                            Choose your preferred order type.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                {
                                    type: "Dine-in",
                                    icon: Utensils,
                                    description: "Enjoy your meal at SALT",
                                },
                                {
                                    type: "Pickup",
                                    icon: ShoppingBag,
                                    description: "Collect your order",
                                },
                                {
                                    type: "Delivery",
                                    icon: Truck,
                                    description: "Delivered to your door",
                                },
                            ].map(({ type, icon: Icon, description }) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => handleOrderTypeChange(type)}
                                    className={`flex flex-col items-center justify-center gap-3 border rounded-xl p-5 transition-all duration-200 ${orderType === type
                                        ? "bg-[#073f70] border-[#073f70] text-white shadow-md"
                                        : "bg-white border-gray-200 text-[#073f70] hover:border-[#073f70] hover:bg-[#f8f6ef]"
                                        }`}
                                >
                                    <div
                                        className={`w-12 h-12 rounded-full flex items-center justify-center ${orderType === type
                                            ? "bg-white/15"
                                            : "bg-[#f0f4f7]"
                                            }`}
                                    >
                                        <Icon
                                            size={25}
                                            strokeWidth={1.8}
                                            className={
                                                orderType === type
                                                    ? "text-white"
                                                    : "text-[#073f70]"
                                            }
                                        />
                                    </div>

                                    <span className="font-semibold text-base">
                                        {type}
                                    </span>

                                    <span
                                        className={`text-xs ${orderType === type
                                            ? "text-white/80"
                                            : "text-gray-500"
                                            }`}
                                    >
                                        {description}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Dine-in Information */}
                    {orderType === "Dine-in" && (
                        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                            <h2 className="text-xl font-bold text-[#073f70] mb-2">
                                Table Information
                            </h2>

                            <p className="text-gray-500 text-sm mb-6">
                                Enter the number of the table you're sitting at.
                            </p>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Table Number
                            </label>

                            <select
                                name="tableNumber"
                                value={formData.tableNumber}
                                onChange={handleChange}
                                required
                                className="checkout-input"
                            >
                                <option value="">
                                    {loadingTables ? "Loading tables..." : "Choose a table"}
                                </option>

                                {tables.map((table) => (
                                    <option key={table.id} value={table.id}>
                                        {table.name} — {table.capacity} seats
                                    </option>
                                ))}
                            </select>
                        </section>
                    )}

                    {/* Customer Contact Information */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                        <h2 className="text-xl font-bold text-[#073f70] mb-6">
                            Contact Information
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    First Name
                                </label>

                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    required
                                    placeholder="First name"
                                    className="checkout-input"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Last Name
                                </label>

                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    required
                                    placeholder="Last name"
                                    className="checkout-input"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter your phone number"
                                    className="checkout-input"
                                />
                            </div>
                        </div>
                    </section>

                    {(orderType === "Pickup" || orderType === "Delivery") && (
                        <>
                            {/* Date and Time */}
                            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                                <h2 className="text-xl font-bold text-[#073f70] mb-6">
                                    {orderType === "Pickup"
                                        ? "Pickup Schedule"
                                        : "Delivery Schedule"}
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Date
                                        </label>

                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            min={new Date().toLocaleDateString("en-CA")}
                                            required
                                            className="checkout-input checkout-date-input"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Time
                                        </label>

                                        <input
                                            type="time"
                                            name="time"
                                            value={formData.time}
                                            onChange={handleChange}
                                            required
                                            className="checkout-input checkout-date-input"
                                        />
                                    </div>
                                </div>
                            </section>
                        </>
                    )}

                    {/* Delivery Address */}
                    {orderType === "Delivery" && (
                        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                            <h2 className="text-xl font-bold text-[#073f70] mb-6">
                                Delivery Address
                            </h2>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Address
                            </label>

                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                                rows="3"
                                placeholder="Enter your complete delivery address"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-[#073f70] focus:ring-1 focus:ring-[#073f70]"
                            />
                        </section>
                    )}

                    {/* Payment */}
                    <div className="flex items-center gap-4 border border-[#073f70] bg-[#f8f6ef] rounded-xl p-4">
                        <div className="w-12 h-12 rounded-full bg-[#073f70] flex items-center justify-center">
                            <Banknote size={24} className="text-white" strokeWidth={1.8} />
                        </div>

                        <div>
                            <p className="font-semibold text-[#073f70]">
                                Cash
                            </p>

                            <p className="text-sm text-gray-500">
                                Pay in cash when your order is served or received.
                            </p>
                        </div>

                        <CheckCircle2
                            size={23}
                            className="ml-auto text-[#073f70]"
                            strokeWidth={2}
                        />
                    </div>

                </div>

                {/* Order Summary */}
                <aside className="h-fit bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 lg:sticky lg:top-6">
                    <h2 className="text-xl font-bold text-[#073f70] mb-6">
                        Order Summary
                    </h2>

                    <p className="text-sm text-gray-500 mb-5">
                        {itemCount} item{itemCount === 1 ? "" : "s"} in your cart
                    </p>

                    <div className="space-y-5 max-h-80 overflow-y-auto pr-1">
                        {cartItems.map((item) => {
                            const image = item.image
                                ? item.image.startsWith("http")
                                    ? item.image
                                    : `http://localhost:5002/uploads/menu-items/${item.image}`
                                : item.images?.[0]?.url || "";

                            const itemId = item.id ?? item.menuItemId;

                            return (
                                <div
                                    key={itemId}
                                    className="flex items-center gap-3"
                                >
                                    {image ? (
                                        <img
                                            src={image}
                                            alt={item.name}
                                            className="w-16 h-16 rounded-lg object-cover"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 rounded-lg bg-[#f8f6ef] flex items-center justify-center text-2xl">
                                            🍽️
                                        </div>
                                    )}

                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-[#073f70] truncate">
                                            {item.name}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Quantity: {item.quantity}
                                        </p>
                                    </div>

                                    <p className="font-semibold text-[#073f70] whitespace-nowrap">
                                        $
                                        {(
                                            Number(item.price) *
                                            Number(item.quantity)
                                        ).toFixed(2)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="border-t border-gray-200 mt-6 pt-5 space-y-3">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between text-gray-600">
                            <span>Delivery Fee</span>

                            <span>
                                {orderType === "Delivery"
                                    ? `$${DELIVERY_FEE.toFixed(2)}`
                                    : "Free"}
                            </span>
                        </div>

                        <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                            <span className="text-lg font-bold text-[#073f70]">
                                Total
                            </span>

                            <span className="text-2xl font-bold text-[#073f70]">
                                ${finalTotal.toFixed(2)}
                            </span>
                        </div>
                    </div>

                    {error && (
                        <div className="mt-5 bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full mt-6 bg-[#073f70] hover:bg-[#052f55] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-lg font-semibold transition"
                    >
                        {submitting ? "Placing Order..." : "Place Order"}
                    </button>

                    <p className="text-xs text-gray-400 text-center mt-4">
                        By placing your order, you confirm your order details.
                    </p>
                </aside>

            </form>

            {/* Custom Input Styling */}
            <style>{`
                .checkout-input {
                    width: 100%;
                    border: 1px solid #d1d5db;
                    border-radius: 9px;
                    padding: 12px 16px;
                    outline: none;
                    background-color: #fffdf8;
                    color: #073f70;
                    font-size: 14px;
                    transition: all 0.2s ease;
                }

                .checkout-input::placeholder {
                    color: #9ca3af;
                }

                .checkout-input:hover {
                    border-color: #4780a0;
                }

                .checkout-input:focus {
                    border-color: #073f70;
                    box-shadow: 0 0 0 3px rgba(7, 63, 112, 0.10);
                    background-color: #ffffff;
                }

                /* Date and Time Inputs */
                .checkout-date-input {
                    color-scheme: light;
                    cursor: pointer;
                    min-height: 46px;
                    accent-color: #073f70;
                }

                .checkout-date-input::-webkit-calendar-picker-indicator {
                    cursor: pointer;
                    opacity: 0.8;
                    filter: invert(19%) sepia(35%) saturate(1914%)
                        hue-rotate(174deg) brightness(91%) contrast(95%);
                    transition: opacity 0.2s ease;
                }

                .checkout-date-input::-webkit-calendar-picker-indicator:hover {
                    opacity: 1;
                }

                .checkout-date-input::-webkit-datetime-edit {
                    color: #073f70;
                }

                .checkout-date-input::-webkit-datetime-edit-fields-wrapper {
                    padding: 0;
                }

                .checkout-date-input::-webkit-datetime-edit-text {
                    color: #4780a0;
                    padding: 0 3px;
                }

                .checkout-date-input::-webkit-datetime-edit-month-field,
                .checkout-date-input::-webkit-datetime-edit-day-field,
                .checkout-date-input::-webkit-datetime-edit-year-field,
                .checkout-date-input::-webkit-datetime-edit-hour-field,
                .checkout-date-input::-webkit-datetime-edit-minute-field {
                    color: #073f70;
                }

                .checkout-date-input::-webkit-datetime-edit-month-field:focus,
                .checkout-date-input::-webkit-datetime-edit-day-field:focus,
                .checkout-date-input::-webkit-datetime-edit-year-field:focus,
                .checkout-date-input::-webkit-datetime-edit-hour-field:focus,
                .checkout-date-input::-webkit-datetime-edit-minute-field:focus {
                    background-color: #073f70;
                    color: white;
                    border-radius: 3px;
                }
            `}</style>
        </div>
    );
}
