
import { createContext, useContext, useEffect, useState } from "react";

const OrderTypeContext = createContext();

export const OrderTypeProvider = ({ children }) => {
    const [orderTypes, setOrderTypes] = useState([]);
    const [loadingOrderTypes, setLoadingOrderTypes] = useState(false);
    const [error, setError] = useState(null);

    // Get all order types
    const getOrderTypes = async () => {
        try {
            setLoadingOrderTypes(true);
            setError(null);

            const response = await fetch(
                "http://localhost:5002/getOrderTypes",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch order types");
            }

            const data = await response.json();

            setOrderTypes(data);
        } catch (error) {
            console.error(error);
            setError("Failed to load order types");
        } finally {
            setLoadingOrderTypes(false);
        }
    };

    // Add order type
    const addOrderType = async (orderType) => {
        try {
            setError(null);

            const response = await fetch(
                "http://localhost:5002/addOrderType",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(orderType),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add order type");
            }

            const newOrderType = await response.json();

            setOrderTypes((prev) => [
                ...prev,
                newOrderType,
            ]);

            return newOrderType;
        } catch (error) {
            console.error(error);
            setError("Failed to add order type");
            throw error;
        }
    };

    // Edit order type
    const editOrderType = async (id, orderType) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/editOrderType/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(orderType),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit order type");
            }

            const updatedOrderType = await response.json();

            setOrderTypes((prev) =>
                prev.map((item) =>
                    item.id === Number(id)
                        ? updatedOrderType
                        : item
                )
            );

            return updatedOrderType;
        } catch (error) {
            console.error(error);
            setError("Failed to edit order type");
            throw error;
        }
    };

    // Delete order type
    const deleteOrderType = async (id) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/deleteOrderType/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete order type");
            }

            await response.json();

            setOrderTypes((prev) =>
                prev.filter(
                    (item) => item.id !== Number(id)
                )
            );
        } catch (error) {
            console.error(error);
            setError("Failed to delete order type");
            throw error;
        }
    };

    useEffect(() => {
        getOrderTypes();
    }, []);

    return (
        <OrderTypeContext.Provider
            value={{
                orderTypes,
                loadingOrderTypes,
                error,
                getOrderTypes,
                addOrderType,
                editOrderType,
                deleteOrderType,
            }}
        >
            {children}
        </OrderTypeContext.Provider>
    );
};

export const useOrderType = () => {
    return useContext(OrderTypeContext);
};
