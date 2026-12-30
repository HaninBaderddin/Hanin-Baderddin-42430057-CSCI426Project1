
import { createContext, useContext, useEffect, useState } from "react";

const RestaurantContext = createContext();

export const RestaurantProvider = ({ children }) => {

    // ========================================
    // MENU ITEMS
    // ========================================

    const [menuItems, setMenuItems] = useState([]);
    const [loadingMenuItems, setLoadingMenuItems] = useState(false);

    const getMenuItems = async () => {
        try {
            setLoadingMenuItems(true);

            const response = await fetch(
                "http://localhost:5002/getMenuItems",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch menu items");
            }

            const data = await response.json();
            setMenuItems(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingMenuItems(false);
        }
    };

    const uploadMenuImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
        "http://localhost:5002/uploadMenuImage",
        {
            method: "POST",
            credentials: "include",
            body: formData
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to upload image");
    }

    return data.filename;
};

    const addMenuItem = async (menuItem) => {
        try {
            const response = await fetch(
                "http://localhost:5002/addMenuItem",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(menuItem),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add menu item");
            }

            const newMenuItem = await response.json();

            setMenuItems((prev) => [...prev, newMenuItem]);

            return newMenuItem;
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const editMenuItem = async (id, updatedItem) => {
        try {
            const response = await fetch(
                `http://localhost:5002/editMenuItem/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        name: updatedItem.name,
                        ingredients: updatedItem.ingredients,
                        image: updatedItem.image,
                        description: updatedItem.description,
                        tags: updatedItem.tags,
                        price: Number(updatedItem.price),
                        category_id: Number(updatedItem.category_id),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || data.message || "Failed to edit menu item"
                );
            }

            // Update the menu items in the context immediately.
            setMenuItems((prevItems) =>
                prevItems.map((item) =>
                    String(item.id) === String(id) ? data : item
                )
            );

            return data;

        } catch (error) {
            console.error("EDIT MENU ITEM ERROR:", error);
            throw error;
        }
    };

    const deleteMenuItem = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5002/deleteMenuItem/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete menu item");
            }

            await response.json();

            setMenuItems((prev) =>
                prev.filter((item) => item.id !== Number(id))
            );
        } catch (error) {
            console.error(error);
            throw error;
        }
    };


    // ========================================
    // CATEGORIES
    // ========================================

    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(false);

    const getCategories = async () => {
        try {
            setLoadingCategories(true);

            const response = await fetch(
                "http://localhost:5002/getCategories",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await response.json();
            setCategories(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingCategories(false);
        }
    };

    const addCategory = async (category) => {
        try {
            const response = await fetch(
                "http://localhost:5002/addCategory",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(category),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add category");
            }

            const newCategory = await response.json();

            setCategories((prev) => [...prev, newCategory]);

            return newCategory;
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const editCategory = async (id, category) => {
        try {
            const response = await fetch(
                `http://localhost:5002/editCategory/${id}`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(category),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit category");
            }

            const updatedCategory = await response.json();

            setCategories((prev) =>
                prev.map((item) =>
                    item.id === Number(id)
                        ? updatedCategory
                        : item
                )
            );

            return updatedCategory;
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const deleteCategory = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5002/deleteCategory/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete category");
            }

            await response.json();

            setCategories((prev) =>
                prev.filter((item) => item.id !== Number(id))
            );
        } catch (error) {
            console.error(error);
            throw error;
        }
    };


    // ========================================
    // RESTAURANT TABLES
    // ========================================

    const [restaurantTables, setRestaurantTables] = useState([]);
    const [loadingRestaurantTables, setLoadingRestaurantTables] =
        useState(false);

    const getRestaurantTables = async () => {
        try {
            setLoadingRestaurantTables(true);

            const response = await fetch(
                "http://localhost:5002/getRestaurantTables",
                {
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch restaurant tables");
            }

            const data = await response.json();
            setRestaurantTables(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoadingRestaurantTables(false);
        }
    };

    const addRestaurantTable = async (restaurantTable) => {
        try {
            const response = await fetch(
                "http://localhost:5002/addRestaurantTable",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(restaurantTable),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to add restaurant table");
            }

            const newRestaurantTable = await response.json();

            setRestaurantTables((prev) => [
                ...prev,
                newRestaurantTable,
            ]);

            return newRestaurantTable;
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const editRestaurantTable = async (id, restaurantTable) => {
        try {
            const response = await fetch(
                `http://localhost:5002/editRestaurantTable/${id}`,
                {
                    method: "PUT",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(restaurantTable),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to edit restaurant table");
            }

            const updatedRestaurantTable = await response.json();

            setRestaurantTables((prev) =>
                prev.map((item) =>
                    item.id === Number(id)
                        ? updatedRestaurantTable
                        : item
                )
            );

            return updatedRestaurantTable;
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    const deleteRestaurantTable = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5002/deleteRestaurantTable/${id}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete restaurant table");
            }

            await response.json();

            setRestaurantTables((prev) =>
                prev.filter((item) => item.id !== Number(id))
            );
        } catch (error) {
            console.error(error);
            throw error;
        }
    };


    // ========================================
    // LOAD ALL RESTAURANT DATA
    // ========================================

    useEffect(() => {
    getMenuItems();
    getCategories();
}, []);


    return (
        <RestaurantContext.Provider
            value={{
                // Menu Items
                menuItems,
                loadingMenuItems,
                getMenuItems,
                addMenuItem,
                editMenuItem,
                deleteMenuItem,
                uploadMenuImage,

                // Categories
                categories,
                loadingCategories,
                getCategories,
                addCategory,
                editCategory,
                deleteCategory,

                // Restaurant Tables
                restaurantTables,
                loadingRestaurantTables,
                getRestaurantTables,
                addRestaurantTable,
                editRestaurantTable,
                deleteRestaurantTable,
            }}
        >
            {children}
        </RestaurantContext.Provider>
    );
};

export const useRestaurant = () => useContext(RestaurantContext);
