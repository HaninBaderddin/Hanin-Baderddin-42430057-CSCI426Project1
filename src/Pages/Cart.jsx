import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Cart = () => {
    const {
        cartItems,
        total,
        itemCount,
        loading,
        error,
        updateQuantity,
        removeFromCart,
        clearCart,
    } = useCart();

    const navigate = useNavigate();

    if (loading) {
        return <div className="py-20 text-center text-[#074d86]">Loading cart...</div>;
    }

    if (error) {
        return <div className="py-20 text-center text-red-600">{error}</div>;
    }

    return (
        <div className="min-h-[70vh] bg-[#fffdf8] px-3 py-10 sm:px-6">
            <div className="mx-auto max-w-[850px]">

                {/* Cart Heading */}
                <div className="mb-9 text-center">
                    <h1 className="text-3xl font-bold text-[#074d86]">
                        Your Cart
                    </h1>
                    <p className="mt-2 text-sm text-[#4780a0]">
                        {itemCount} items in your cart
                    </p>
                </div>

                {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                        <ShoppingBag size={45} className="text-[#4780a0]" />
                        <h2 className="text-xl font-bold text-[#074d86]">
                            Your Cart Is Empty
                        </h2>
                        <p className="text-sm text-[#4780a0]">
                            Add some delicious items from our menu.
                        </p>

                        <button
                            onClick={() => navigate("/")}
                            className="rounded-lg border border-[#073f7020] bg-[#f8f6ef] px-4 py-2 text-sm font-medium text-[#30678d] transition hover:bg-[#eee9dc]"
                        >
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Clear Cart */}
                        <div className="mb-4 flex justify-end">
                            <button
                                onClick={clearCart}
                                className="flex items-center gap-2 text-sm font-medium text-red-500 transition hover:text-red-700"
                            >
                                <Trash2 size={15} />
                                Clear Cart
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex flex-col gap-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-2xl border border-[#073f7020] bg-[#fffdf8] shadow-[0_8px_20px_rgb(7_63_112_/_8%)]"
                                >
                                    {/* Main Item Information */}
                                    <div className="flex items-center gap-4 p-3 sm:gap-5 sm:p-4">

                                        {/* Image */}
                                        <div className="h-[95px] w-[95px] shrink-0 overflow-hidden rounded-xl sm:h-[115px] sm:w-[115px]">
                                            <img
                                                src={
                                                    item.image?.startsWith("http")
                                                        ? item.image
                                                        : `http://localhost:5002/uploads/menu-items/${item.image}`
                                                }
                                                alt={item.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>

                                        {/* Name and Additional Information */}
                                        <div className="min-w-0 flex-1 text-left">
                                            <h3 className="text-base font-bold leading-snug text-[#074d86] sm:text-xl">
                                                {item.name}
                                            </h3>

                                            {item.description && (
                                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4780a0] sm:text-sm">
                                                    {item.description}
                                                </p>
                                            )}

                                            {item.ingredients && (
                                                <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-[#30678d] sm:text-xs">
                                                    <span className="font-semibold">Ingredients: </span>
                                                    {Array.isArray(item.ingredients)
                                                        ? item.ingredients.join(", ")
                                                        : item.ingredients}
                                                </p>
                                            )}
                                        </div>

                                        {/* Delete Icon */}
                                        <button
                                            type="button"
                                            onClick={() => removeFromCart(item.id)}
                                            aria-label={`Delete ${item.name}`}
                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f8eeee] text-red-500 transition hover:bg-[#f3dede]"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    {/* Quantity and Subtotal */}
                                    {/* Quantity and Price */}
                                    <div className="flex items-center justify-between border-t border-[#073f7015] bg-[#f8f6ef]/60 px-4 py-3 sm:px-5">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-semibold text-[#4780a0]">
                                                Quantity
                                            </span>

                                            <div className="flex items-center gap-2 rounded-lg border border-[#073f7020] bg-[#fffdf8] px-2 py-1">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(item.id, item.quantity - 1)
                                                    }
                                                    disabled={item.quantity <= 1}
                                                    className="flex h-7 w-7 items-center justify-center rounded-md text-[#073f70] transition hover:bg-[#e7e0d2] disabled:opacity-30"
                                                >
                                                    <Minus size={14} />
                                                </button>

                                                <span className="min-w-[18px] text-center text-sm font-bold text-[#073f70]">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(item.id, item.quantity + 1)
                                                    }
                                                    className="flex h-7 w-7 items-center justify-center rounded-md text-[#073f70] transition hover:bg-[#e7e0d2]"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>

                                        <p className="text-sm font-bold text-[#074d86]">
                                            ${(Number(item.price) * item.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Cart Summary */}
                        <div className="mx-auto mt-6 w-full max-w-[850px]">
                            <div className="flex flex-col gap-4 rounded-2xl border border-[#073f7020] bg-[#fffdf8] p-4 shadow-[0_8px_20px_rgb(7_63_112_/_8%)] sm:flex-row sm:items-center sm:justify-between sm:p-5">

                                {/* Total Price */}
                                <div>
                                    <p className="m-0 text-xs font-medium text-[#4780a0] sm:text-sm">
                                        Total Price
                                    </p>

                                    <p className="mt-1 text-xl font-bold text-[#074d86] sm:text-2xl">
                                        ${Number(total).toFixed(2)}
                                    </p>
                                </div>

                                {/* Navigation Buttons */}
                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={() => navigate("/")}
                                        className="rounded-xl border border-[#073f7020] bg-[#f8f6ef] px-6 py-3 text-sm font-semibold text-[#30678d] transition hover:bg-[#eee9dc]"
                                    >
                                        Continue Shopping
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => navigate("/checkout")}
                                        className="rounded-xl bg-[#073f70] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0a568f] active:scale-[0.98]"
                                    >
                                        Checkout
                                    </button>
                                </div>

                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Cart;