
import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(false);
    const [error, setError] = useState(null);

    // Get all orders
    const getOrders = async () => {
        try {
            setLoadingOrders(true);
            setError(null);

            const response = await fetch(
                "http://localhost:5002/getOrders",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch orders");
            }

            const data = await response.json();
            setOrders(data);
        } catch (error) {
            console.error(error);
            setError("Failed to load orders");
        } finally {
            setLoadingOrders(false);
        }
    };

    // Add order
    const addOrder = async (order) => {
        try {
            setError(null);

            const response = await fetch(
                "http://localhost:5002/addOrder",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(order),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add order");
            }

            const newOrder = await response.json();

            setOrders((prevOrders) => [
                ...prevOrders,
                newOrder,
            ]);

            return newOrder;
        } catch (error) {
            console.error(error);
            setError("Failed to add order");
            throw error;
        }
    };

    // Edit order
    const editOrder = async (id, order) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/editOrder/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(order),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit order");
            }

            const updatedOrder = await response.json();

            setOrders((prev) =>
                prev.map((item) =>
                    item.id === Number(id)
                        ? {
                            ...item,
                            ...updatedOrder,
                        }
                        : item
                )
            );

            return updatedOrder;

        } catch (error) {
            console.error(error);
            setError("Failed to edit order");
            throw error;
        }
    };

    // Delete order
    const deleteOrder = async (id) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/deleteOrder/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete order");
            }

            await response.json();

            setOrders((prevOrders) =>
                prevOrders.filter(
                    (item) => item.order_id !== Number(id)
                )
            );
        } catch (error) {
            console.error(error);
            setError("Failed to delete order");
            throw error;
        }
    };

    // Get orders when the context loads
    useEffect(() => {
        getOrders();
    }, []);

    return (
        <OrderContext.Provider
            value={{
                orders,
                loadingOrders,
                error,
                getOrders,
                addOrder,
                editOrder,
                deleteOrder,
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};

export const useOrder = () => {
    return useContext(OrderContext);
};
