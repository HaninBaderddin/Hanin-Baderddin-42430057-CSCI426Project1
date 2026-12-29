import { useEffect, useState } from "react";
import { MenuItemCard } from "../Components/MenuItemCard";
import { useCart } from "../context/CartContext";

export const Home = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchMenuItems = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5002/getMenuItems"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch menu items");
                }

                const data = await response.json();
                setMenuItems(data);
            } catch (error) {
                console.error("Error fetching menu items:", error);
                setError("Unable to load menu items.");
            } finally {
                setLoading(false);
            }
        };

        fetchMenuItems();
    }, []);

    return (
        <div className="min-h-screen bg-[#fffdf8]">

            {/* Your existing homepage content goes here */}

            <section className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
                <div className="mb-9 text-center">
                    <h2 className="text-3xl font-bold text-[#074d86]">
                        Our Menu
                    </h2>

                    <p className="mt-2 text-sm text-[#4780a0]">
                        Explore our selection of dishes.
                    </p>
                </div>

                {loading ? (
                    <p className="text-center text-[#073f70]/60">
                        Loading menu...
                    </p>
                ) : error ? (
                    <p className="text-center text-red-600">
                        {error}
                    </p>
                ) : menuItems.length === 0 ? (
                    <p className="text-center text-[#073f70]/60">
                        No menu items available.
                    </p>
                ) : (
                    <div className="flex flex-col gap-4">
                        {menuItems.map((item) => (
                            <MenuItemCard key={item.id} menuItem={item} onAddToCart={addToCart} />
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
};

