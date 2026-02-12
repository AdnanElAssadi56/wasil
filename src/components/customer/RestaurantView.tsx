import { Restaurant, MenuItem } from "@/data/restaurants";
import { RestaurantHero } from "./restaurant/RestaurantHero";
import { MenuCategory } from "./restaurant/MenuCategory";
import { CategoryPills } from "./shared/CategoryPills";
import { useState, useEffect } from "react";

interface RestaurantViewProps {
    restaurant: Restaurant;
    onBack: () => void;
    onAddToCart: (item: MenuItem, restaurantId: string) => void;
}

export function RestaurantView({ restaurant, onBack, onAddToCart }: RestaurantViewProps) {
    // Derive categories from menu items
    const uniqueCategories = Array.from(new Set(restaurant.menu.map(m => m.category)));
    const categories = ["Popular", ...uniqueCategories.filter(c => c !== "Popular")];

    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Scroll handling for sticky alignment
    const scrollToCategory = (cat: string) => {
        setActiveCategory(cat);
        const element = document.getElementById(cat);
        if (element) {
            // Offset for Hero (sticky header 64px + tabs 60px + buffer)
            const headerOffset = 130;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-32">
            <RestaurantHero restaurant={restaurant} onBack={onBack} />

            {/* Active Offer Banner */}
            {restaurant.hasOffer && (
                <div className="max-w-7xl mx-auto px-4 mt-6 mb-2">
                    <div className="bg-green-600 text-white px-4 py-3 text-center font-bold text-sm tracking-wide flex justify-between items-center rounded-xl shadow-lg shadow-green-200">
                        <span>🎉 {restaurant.offerTitle || "Special Offer Active!"}</span>
                        <button
                            className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded text-xs transition-colors backdrop-blur-sm"
                            onClick={() => {
                                navigator.clipboard.writeText("SAVE20");
                            }}
                        >
                            Copy Code: SAVE20
                        </button>
                    </div>
                </div>
            )}

            {/* Sticky Menu Nav - Sticks below the 16 (64px) header */}
            <div className="sticky top-16 z-30 bg-gray-50/95 backdrop-blur-sm border-b border-gray-100 py-3 md:px-8 shadow-sm">
                <div className="max-w-7xl mx-auto">
                    <CategoryPills
                        categories={categories}
                        activeCategory={activeCategory}
                        onSelect={(cat) => cat && scrollToCategory(cat)}
                    />
                </div>
            </div>

            {/* Content */}
            <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-12 min-h-screen">
                {categories.map(cat => {
                    const items = restaurant.menu.filter(m => {
                        if (cat === "Popular") return m.isPopular;
                        return m.category === cat;
                    });

                    if (items.length === 0) return null;

                    return (
                        <div key={cat} id={cat} className="scroll-mt-32">
                            <MenuCategory
                                title={cat}
                                items={items}
                                onAdd={(item: MenuItem) => onAddToCart(item, restaurant.id)}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
