import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MenuItemCard } from "../Components/MenuItemCard";
import { useCart } from "../context/CartContext";


export const Home = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const navigate = useNavigate();

    const { addToCart } = useCart();

    // Get the categories directly from the menu items
    const categories = [
        "All",
        ...new Set(menuItems.map((item) => item.category).filter(Boolean))
    ];

    // Display all items or only items from the selected category
    const visibleItems = activeCategory === "All"
        ? menuItems
        : menuItems.filter(
            (item) => item.category === activeCategory
        );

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
                <div className="relative mb-9 text-center">

                    <button
                        type="button"
                        onClick={() => navigate("/feedback")}
                        aria-label="Leave feedback"
                        className="absolute right-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#073f7020] bg-[#f8f6ef] text-[#073f70] transition hover:bg-[#e7f0ee] active:scale-95"
                    >
                        <Heart size={19} strokeWidth={1.8} />
                    </button>

                    <h2 className="text-3xl font-bold text-[#074d86]">
                        Our Menu
                    </h2>

                    <p className="mt-2 text-sm text-[#4780a0]">
                        Explore our selection of dishes.
                    </p>

                </div>
                {/* Menu Category Filter */}
                <nav
                    aria-label="Menu categories"
                    className="mb-8 flex flex-wrap justify-center gap-2"
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeCategory === category
                                ? "bg-[#073f70] text-white shadow-sm"
                                : "border border-[#073f7020] bg-white text-[#30678d] hover:border-[#073f70] hover:bg-[#e7f0ee]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </nav>

                {loading ? (
                    <p className="text-center text-[#073f70]/60">
                        Loading menu...
                    </p>
                ) : error ? (
                    <p className="text-center text-red-600">
                        {error}
                    </p>
                ) : visibleItems.length === 0 ? (
                    <p className="text-center text-[#073f70]/60">
                        No menu items available in this category.
                    </p>
                ) : (
                    <div className="flex flex-col gap-4">
                        {visibleItems.map((item) => (
                            <MenuItemCard
                                key={item.id}
                                menuItem={item}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                )}

                {/* About Us Button navigates to about us page */}
                <div className="mt-10 flex justify-center">
                    <button
                        type="button"
                        onClick={() => navigate("/About")}
                        className="rounded-full border-2 border-[#073f70] bg-[#073f70] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:border-[#074d86] hover:bg-[#074d86] active:scale-95"
                    >
                        Discover Our Story
                    </button>
                </div>
            </section>

        </div>
    );
};

