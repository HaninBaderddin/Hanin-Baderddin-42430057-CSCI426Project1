
import { createContext, useContext, useEffect, useState } from "react";

const PaymentContext = createContext();

export const PaymentProvider = ({ children }) => {
    const [payments, setPayments] = useState([]);
    const [loadingPayments, setLoadingPayments] = useState(false);
    const [error, setError] = useState(null);

    // Get all payments
    const getPayments = async () => {
        try {
            setLoadingPayments(true);
            setError(null);

            const response = await fetch(
                "http://localhost:5002/getPayments",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch payments");
            }

            const data = await response.json();

            setPayments(data);
        } catch (error) {
            console.error(error);
            setError("Failed to load payments");
        } finally {
            setLoadingPayments(false);
        }
    };

    // Add payment
    const addPayment = async (payment) => {
        try {
            setError(null);

            const response = await fetch(
                "http://localhost:5002/addPayment",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payment),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add payment");
            }

            const newPayment = await response.json();

            setPayments((prevPayments) => [
                ...prevPayments,
                newPayment,
            ]);

            return newPayment;
        } catch (error) {
            console.error(error);
            setError("Failed to add payment");
            throw error;
        }
    };

    // Edit payment
    const editPayment = async (id, payment) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/editPayment/${id}`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payment),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit payment");
            }

            const updatedPayment = await response.json();

            setPayments((prevPayments) =>
                prevPayments.map((item) =>
                    item.id === Number(id)
                        ? updatedPayment
                        : item
                )
            );

            return updatedPayment;
        } catch (error) {
            console.error(error);
            setError("Failed to edit payment");
            throw error;
        }
    };

    // Delete payment
    const deletePayment = async (id) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/deletePayment/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete payment");
            }

            await response.json();

            setPayments((prevPayments) =>
                prevPayments.filter(
                    (item) => item.id !== Number(id)
                )
            );
        } catch (error) {
            console.error(error);
            setError("Failed to delete payment");
            throw error;
        }
    };

    // Get payments when the context loads
    useEffect(() => {
        getPayments();
    }, []);

    return (
        <PaymentContext.Provider
            value={{
                payments,
                loadingPayments,
                error,
                getPayments,
                addPayment,
                editPayment,
                deletePayment,
            }}
        >
            {children}
        </PaymentContext.Provider>
    );
};

export const usePayment = () => {
    return useContext(PaymentContext);
};
