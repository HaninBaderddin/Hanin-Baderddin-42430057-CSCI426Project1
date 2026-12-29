
import { createContext, useContext, useEffect, useState } from "react";

const CustomerContext = createContext();

export const CustomerProvider = ({ children }) => {
    const [customers, setCustomers] = useState([]);
    const [loadingCustomers, setLoadingCustomers] = useState(false);
    const [error, setError] = useState(null);

    // Get all customers
    const getCustomers = async () => {
        try {
            setLoadingCustomers(true);
            setError(null);

            const response = await fetch(
                "http://localhost:5002/getCustomers",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch customers");
            }

            const data = await response.json();

            setCustomers(data);
        } catch (error) {
            console.error(error);
            setError("Failed to load customers");
        } finally {
            setLoadingCustomers(false);
        }
    };

    // Add customer
    const addCustomer = async (customer) => {
        try {
            setError(null);

            const response = await fetch(
                "http://localhost:5002/addCustomer",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(customer),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add customer");
            }

            const newCustomer = await response.json();

            setCustomers((prevCustomers) => [
                ...prevCustomers,
                newCustomer,
            ]);

            return newCustomer;
        } catch (error) {
            console.error(error);
            setError("Failed to add customer");
            throw error;
        }
    };

    // Edit customer
    const editCustomer = async (id, customer) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/editCustomer/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(customer),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit customer");
            }

            const updatedCustomer = await response.json();

            setCustomers((prevCustomers) =>
                prevCustomers.map((item) =>
                    item.id === Number(id)
                        ? updatedCustomer
                        : item
                )
            );

            return updatedCustomer;
        } catch (error) {
            console.error(error);
            setError("Failed to edit customer");
            throw error;
        }
    };

    // Delete customer
    const deleteCustomer = async (id) => {
        try {
            setError(null);

            const response = await fetch(
                `http://localhost:5002/deleteCustomer/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete customer");
            }

            await response.json();

            setCustomers((prevCustomers) =>
                prevCustomers.filter(
                    (item) => item.id !== Number(id)
                )
            );
        } catch (error) {
            console.error(error);
            setError("Failed to delete customer");
            throw error;
        }
    };

    // Get customers when the context loads
    useEffect(() => {
        getCustomers();
    }, []);

    return (
        <CustomerContext.Provider
            value={{
                customers,
                loadingCustomers,
                error,
                getCustomers,
                addCustomer,
                editCustomer,
                deleteCustomer,
            }}
        >
            {children}
        </CustomerContext.Provider>
    );
};

export const useCustomer = () => {
    return useContext(CustomerContext);
};
