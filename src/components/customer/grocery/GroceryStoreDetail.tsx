import { GroceryStore, GroceryProduct } from "@/data/groceries";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { SearchBar } from "../shared/SearchBar";
import { CategoryPills } from "../shared/CategoryPills";
import { ProductCard } from "./ProductCard";

interface GroceryStoreDetailProps {
    store: GroceryStore;
    onBack: () => void;
    onAddToCart: (product: GroceryProduct) => void;
}

export function GroceryStoreDetail({ store, onBack, onAddToCart }: GroceryStoreDetailProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    const categories = Array.from(new Set(store.products.map(p => p.category)));

    const filteredProducts = store.products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory ? p.category === activeCategory : true;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-white pb-20">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">
                <div className="px-4 py-3 flex items-center gap-4">
                    <button
                        onClick={onBack}
                        className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <h2 className="font-bold text-lg text-gray-900 leading-tight">{store.name}</h2>
                        <p className="text-xs text-gray-500">Delivery in {store.deliveryTime} min</p>
                    </div>
                </div>

                <div className="px-4 pb-3 space-y-3">
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder={`Search inside ${store.name}...`}
                    />
                    <CategoryPills
                        categories={categories}
                        activeCategory={activeCategory}
                        onSelect={setActiveCategory}
                    />
                </div>
            </div>

            {/* Products Grid */}
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} onAdd={onAddToCart} />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    <p>No products found.</p>
                </div>
            )}
        </div>
    );
}
