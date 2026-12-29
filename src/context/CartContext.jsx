
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

const API_URL = "http://localhost:5002";
const CART_STORAGE_KEY = "salt-cart-items";

// Read previously saved items in case we need to migrate them.
const readStoredCart = () => {
    try {
        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        const parsedCart = storedCart ? JSON.parse(storedCart) : [];
        return Array.isArray(parsedCart) ? parsedCart : [];
    } catch {
        return [];
    }
};

// Make requests to the backend and include the session cookie.
const apiRequest = async (url, options = {}) => {
    const response = await fetch(`${API_URL}${url}`, {
        ...options,
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || data.message || "Cart request failed.");
    }

    return data;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [notification, setNotification] = useState(null);
    const [loading, setLoading] = useState(true);

    // Get the cart from the backend session.
    const fetchCart = async () => {
        const data = await apiRequest("/cart");

        const items = data.items || [];

        setCartItems(items);
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));

        return items;
    };

    // Load the backend cart when the application starts.
    useEffect(() => {
        const initializeCart = async () => {
            try {
                const data = await apiRequest("/cart");
                let items = data.items || [];

                // Migrate old localStorage items if the backend cart is empty.
                if (items.length === 0) {
                    const oldItems = readStoredCart();

                    for (const item of oldItems) {
                        const menuItemId = Number(item.id);
                        const quantity = Number(item.quantity);

                        if (
                            Number.isInteger(menuItemId) &&
                            menuItemId > 0 &&
                            Number.isInteger(quantity) &&
                            quantity > 0
                        ) {
                            await apiRequest("/cart/items", {
                                method: "POST",
                                body: JSON.stringify({
                                    menuItemId,
                                    quantity,
                                }),
                            });
                        }
                    }

                    if (oldItems.length > 0) {
                        items = await fetchCart();
                    }
                }

                setCartItems(items);
                localStorage.setItem(
                    CART_STORAGE_KEY,
                    JSON.stringify(items)
                );

            } catch (error) {
                console.error("INITIAL CART ERROR:", error);
                setNotification({
                    id: Date.now(),
                    message: error.message,
                    type: "error",
                });
            } finally {
                setLoading(false);
            }
        };

        initializeCart();
    }, []);

    // Add an item to the backend cart.
    const addToCart = async (menuItem, quantity = 1) => {
        try {
            await apiRequest("/cart/items", {
                method: "POST",
                body: JSON.stringify({
                    menuItemId: Number(menuItem.id),
                    quantity: Math.max(1, Number(quantity) || 1),
                }),
            });

            await fetchCart();

            setNotification({
                id: Date.now(),
                message: `${menuItem.name} added to your cart.`,
                type: "success",
            });

        } catch (error) {
            console.error("ADD TO CART ERROR:", error);

            setNotification({
                id: Date.now(),
                message: error.message,
                type: "error",
            });
        }
    };

    // Update an item's quantity.
    const updateQuantity = async (id, quantity) => {
        try {
            const amount = Number(quantity);

            if (amount <= 0) {
                await removeFromCart(id);
                return;
            }

            await apiRequest(`/cart/items/${id}`, {
                method: "PATCH",
                body: JSON.stringify({ quantity: amount }),
            });

            await fetchCart();

        } catch (error) {
            console.error("UPDATE CART ERROR:", error);
            showNotification(error.message, "error");
        }
    };

    // Remove one item.
    const removeFromCart = async (id) => {
        try {
            await apiRequest(`/cart/items/${id}`, {
                method: "DELETE",
            });

            await fetchCart();

            setNotification({
                id: Date.now(),
                message: "Item removed from your cart.",
                type: "info",
            });

        } catch (error) {
            console.error("REMOVE CART ITEM ERROR:", error);
            showNotification(error.message, "error");
        }
    };

    // Clear the entire cart.
    const clearCart = async () => {
        try {
            await apiRequest("/cart", {
                method: "DELETE",
            });

            await fetchCart();

        } catch (error) {
            console.error("CLEAR CART ERROR:", error);
            showNotification(error.message, "error");
        }
    };

    const showNotification = (message, type = "success") => {
        setNotification(
            message
                ? { id: Date.now(), message, type }
                : null
        );
    };

    const itemCount = cartItems.reduce(
        (count, item) => count + Number(item.quantity || 0),
        0
    );

    const total = cartItems.reduce(
        (sum, item) =>
            sum + Number(item.price || 0) * Number(item.quantity || 0),
        0
    );

    const value = {
        cartItems,
        itemCount,
        total,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        notification,
        showNotification,
        fetchCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider.");
    }

    return context;
};
