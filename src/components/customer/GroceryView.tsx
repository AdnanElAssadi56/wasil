import { GroceryStore, GroceryProduct, groceryStores } from "@/data/groceries";
import { ChevronLeft, Plus, Search, Clock, Star, MapPin, ShoppingBag, Store, Pill, ShoppingBasket, Gift } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ImageWithFallback } from "../shared/ImageWithFallback";

interface GroceryViewProps {
    onBack?: () => void;
    onAddToCart: (item: GroceryProduct, storeId: string) => void;
    initialType?: string; // If null, show HUB.
}

export function GroceryView({ onBack, onAddToCart, initialType }: GroceryViewProps) {
    const [activeStore, setActiveStore] = useState<GroceryStore | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    // Scroll to top of product grid when category changes
    useEffect(() => {
        if (activeStore) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [activeCategory, activeStore]);

    // Internal state for hub navigation if initialType is not provided
    const [hubType, setHubType] = useState<string | null>(initialType || null);

    // Scroll to top when Hub changes (e.g. entering "Grocery" from hub selector)
    useEffect(() => {
        if (hubType) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [hubType]);

    // Filter Stores based on Hub selection + Search
    const filteredStores = groceryStores.filter(store => {
        const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            store.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesType = hubType ? store.type === hubType : true;

        return matchesSearch && matchesType;
    });

    const getFilteredProducts = (store: GroceryStore) => {
        return store.products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = activeCategory ? p.category === activeCategory : true;
            return matchesSearch && matchesCategory;
        });
    };

    // HUBS CONFIG
    const HUBS = [
        { id: 'grocery', label: 'Grocery', icon: ShoppingBasket, color: 'bg-emerald-100 text-emerald-700', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop' },
        { id: 'pharmacy', label: 'Pharmacy', icon: Pill, color: 'bg-blue-100 text-blue-700', img: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=800&auto=format&fit=crop' },
        { id: 'bakery', label: 'Bakery', icon: Store, color: 'bg-amber-100 text-amber-700', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop' },
        { id: 'retail', label: 'Retail', icon: Gift, color: 'bg-purple-100 text-purple-700', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop' },
    ];

    // If no specific hub selected and no active store, show the HUB SELECTOR
    const showHubSelector = !hubType && !activeStore && !initialType;

    // Derived current hub for banner
    const currentHub = hubType ? HUBS.find(h => h.id === hubType) : null;

    return (
        <div className="pb-32 bg-gray-50 min-h-screen font-sans antialiased">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => {
                                if (activeStore) setActiveStore(null);
                                else if (hubType && !initialType) setHubType(null); // Go back to Hub Selector
                                else if (onBack) onBack(); // Go back to Home
                            }}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
                        >
                            <ChevronLeft size={24} className="text-gray-900 group-hover:scale-110 transition-transform" />
                        </button>
                        <h1 className="text-xl font-black text-gray-900 tracking-tight">
                            {activeStore ? activeStore.name :
                                currentHub ? currentHub.label :
                                    "Stores Hub"}
                        </h1>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-8">
                <AnimatePresence mode="wait">

                    {/* === 1. HUB SELECTOR === */}
                    {showHubSelector && (
                        <motion.div
                            key="hub-selector"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="space-y-8"
                        >
                            {/* Search */}
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search stores..."
                                    className="w-full bg-white pl-12 pr-4 py-4 rounded-2xl shadow-sm border border-gray-100 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* Hub Grid */}
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Shop by Category</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {HUBS.map(hub => (
                                        <div
                                            key={hub.id}
                                            onClick={() => setHubType(hub.id)}
                                            className="relative overflow-hidden group cursor-pointer rounded-3xl h-56 shadow-sm hover:shadow-xl transition-all duration-500"
                                        >
                                            <img src={hub.img} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                                            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                                <hub.icon className="text-white mb-2 opacity-80 group-hover:scale-110 transition-transform origin-bottom-left" size={32} />
                                                <h3 className="text-white font-black text-3xl tracking-tight leading-none">{hub.label}</h3>
                                                <p className="text-white/70 text-sm font-medium mt-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">Browse Stores</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* === 2. STORE LIST === */}
                    {!showHubSelector && !activeStore && (
                        <motion.div
                            key="store-list"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            {/* CATEGORY BANNER */}
                            {currentHub && (
                                <motion.div
                                    animate={{ opacity: 1, y: 0 }}
                                    className="relative h-48 md:h-64 rounded-3xl overflow-hidden mb-8 shadow-md"
                                >
                                    <ImageWithFallback src={currentHub.img} alt={currentHub.label} className="w-full h-full object-cover" fallbackType={currentHub.id as any} />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center px-8 sm:px-12">
                                        <div className="text-white">
                                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md mb-2 border border-white/30`}>
                                                <currentHub.icon size={14} className="text-white" />
                                                <span className="text-xs font-bold uppercase tracking-wider">{currentHub.label}</span>
                                            </div>
                                            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-2">
                                                Fastest {currentHub.label} <br /> Delivery
                                            </h2>
                                            <p className="text-white/80 font-medium max-w-md">
                                                Order from the best {currentHub.label.toLowerCase()} stores in your area. Delivered in minutes.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredStores.map((store, idx) => (
                                    <motion.div
                                        key={store.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        onClick={() => setActiveStore(store)}
                                        className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden group"
                                    >
                                        <div className="h-40 relative bg-gray-50 overflow-hidden">
                                            <ImageWithFallback
                                                src={store.logo}
                                                alt={store.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                fallbackType={store.type as any || 'grocery'}
                                            />
                                            <div className="absolute bottom-3 right-3 bg-white px-2 py-1 rounded-lg text-xs font-bold text-gray-900 shadow-sm">
                                                {store.deliveryTime}
                                            </div>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-bold text-gray-900 text-lg mb-1">{store.name}</h3>
                                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                                <Star size={12} className="text-green-500 fill-green-500" /> {store.rating} ({store.ratingCount})
                                                <span>•</span>
                                                {store.tags.join(", ")}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* === 3. PRODUCT GRID === */}
                    {activeStore && (
                        <motion.div
                            key="product-grid"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                        >
                            {/* Categories Filtering */}
                            <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar mb-6 sticky top-16 z-30 bg-gray-50/95 py-2 backdrop-blur-sm -mx-4 px-4">
                                {["All", ...new Set(activeStore.products.map(p => p.category))].map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat === "All" ? null : cat)}
                                        className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${(cat === "All" && !activeCategory) || activeCategory === cat
                                            ? 'bg-gray-900 text-white shadow-md'
                                            : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {getFilteredProducts(activeStore).map((product, idx) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: idx * 0.03 }}
                                        className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm relative group"
                                    >
                                        <div className="aspect-square bg-gray-50 rounded-xl mb-3 overflow-hidden relative">
                                            <ImageWithFallback
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                                                fallbackType={getProductFallbackType(product.category, activeStore.type || 'grocery')}
                                                iconSize={32}
                                            />
                                            <button
                                                onClick={() => onAddToCart(product, activeStore.id)}
                                                className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-green-600 shadow-md hover:bg-green-600 hover:text-white transition-all"
                                            >
                                                <Plus size={18} />
                                            </button>
                                        </div>
                                        <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                                        <p className="text-sm font-black text-gray-900">{product.price} LYD</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </main >
        </div >
    );
}

function getProductFallbackType(category: string, storeType: string): any {
    const cat = category.toLowerCase();

    // Exact Matches & Keywords
    if (cat.includes('vegetable') || cat.includes('produce') || cat.includes('herb')) return 'vegetable';
    if (cat.includes('fruit')) return 'fruit';
    if (cat.includes('meat') || cat.includes('chicken') || cat.includes('beef') || cat.includes('lamb')) return 'meat';
    if (cat.includes('sea') || cat.includes('fish')) return 'seafood';
    if (cat.includes('bread') || cat.includes('pastry') || cat.includes('cake') || cat.includes('cookie') || cat.includes('dessert')) return 'bakery';
    if (cat.includes('beverage') || cat.includes('drink') || cat.includes('juice') || cat.includes('tea') || cat.includes('coffee') || cat.includes('water')) return 'drink';
    if (cat.includes('medicine') || cat.includes('health') || cat.includes('vitamin') || cat.includes('supple') || cat.includes('pharmacy') || cat.includes('aid') || cat.includes('care')) return 'pharmacy';
    if (cat.includes('electronic') || cat.includes('cable') || cat.includes('adapter') || cat.includes('phone') || cat.includes('audio') || cat.includes('power')) return 'electronics';
    if (cat.includes('gift') || cat.includes('toy') || cat.includes('home') || cat.includes('flower') || cat.includes('jewelry')) return 'retail';

    // Store Type Fallbacks
    if (storeType === 'pharmacy') return 'pharmacy';
    if (storeType === 'bakery') return 'bakery';
    if (storeType === 'retail') return 'retail';

    return 'grocery';
}
