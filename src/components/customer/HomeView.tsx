import PromoCarousel from "@/components/PromoCarousel";
import { CategoryRail } from "@/components/customer/home/CategoryRail";
import { HorizontalScrollSection } from "@/components/customer/home/HorizontalScrollSection";
import { restaurants, Restaurant } from "@/data/restaurants";
import { useState } from "react";
import { MapPin, Search, Filter, Bell, Heart, ChevronDown, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/toast";
import { ImageWithFallback } from "../shared/ImageWithFallback";

interface HomeViewProps {
    onNavigate: (view: string, params?: { filter?: string; search?: string }) => void;
    onSelectRestaurant: (restaurant: Restaurant) => void;
}

export function HomeView({ onNavigate, onSelectRestaurant }: HomeViewProps) {
    const { toast } = useToast();
    const [searchQuery, setSearchQuery] = useState("");

    // Section Data Logic
    const popularRestaurants = restaurants.filter(r => r.rating >= 4.7);
    const newRestaurants = restaurants.filter(r => r.id === 'r1' || r.id === 'r5' || r.id === 'r10'); // Mock "New"
    const fastFood = restaurants.filter(r => r.cuisine === 'Fast Food' || r.cuisine === 'Burgers' || r.cuisine === 'Pizza');
    const healthy = restaurants.filter(r => r.cuisine === 'Healthy' || r.cuisine === 'Asian');
    const hasOffers = restaurants.filter(r => r.hasOffer);
    const budgetFriendly = restaurants.filter(r => r.deliveryFee <= 2 || r.priceRange === '$'); // Assuming priceRange exists or using low fee

    // Get a flat list of popular items from all restaurants
    const recommendedItems = restaurants.flatMap(r => r.menu.filter(m => m.isPopular).map(m => ({ ...m, restaurantName: r.name, restaurantId: r.id }))).slice(0, 10);

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            onNavigate('browse', { search: searchQuery });
        }
    };

    return (
        <div className="pb-32 bg-gray-50/50 min-h-screen font-sans">
            {/* Header */}
            <header className="bg-white sticky top-0 z-30 border-b border-gray-100 shadow-sm/50 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <div
                            onClick={() => toast({ title: "Change Location", description: "Delivery location selection coming soon!" })}
                            className="flex flex-col cursor-pointer group"
                        >
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider group-hover:text-green-600 transition-colors">Delivering to</span>
                            <div className="flex items-center gap-1 text-gray-900 font-black text-sm group-hover:text-green-600 transition-colors">
                                <span>Home • Tripoli Central</span>
                                <ChevronDown size={14} className="text-gray-400 group-hover:text-green-600 transition-colors" />
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => toast({ title: "Favorites", description: "Your saved places will appear here." })}
                                className="p-2.5 bg-gray-50 hover:bg-red-50 hover:text-red-500 rounded-full text-gray-600 transition-colors"
                            >
                                <Heart size={20} />
                            </button>
                            <button
                                onClick={() => toast({ title: "Notifications", description: "No new updates at the moment." })}
                                className="p-2.5 bg-gray-50 hover:bg-green-50 hover:text-green-600 rounded-full text-gray-600 transition-colors relative"
                            >
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative flex-1 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search 'Burgers' or 'Al Mando'"
                                value={searchQuery}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setSearchQuery(val);
                                    if (val.trim().length > 0) {
                                        onNavigate('browse', { search: val });
                                    }
                                }}
                                onKeyDown={handleSearch}
                                className="w-full bg-gray-100/80 hover:bg-gray-100 focus:bg-white rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500/50 transition-all font-medium placeholder:text-gray-400 border border-transparent shadow-sm"
                            />
                        </div>
                        <button
                            onClick={() => onNavigate('browse')}
                            className="p-3.5 bg-gray-900 rounded-2xl text-white hover:bg-black transition-all hover:scale-105 shadow-md flex items-center justify-center"
                        >
                            <Filter size={20} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Scrollable Content */}
            <div className="max-w-7xl mx-auto py-6 space-y-10">

                {/* Promo Carousel (Hero) */}
                <div className="px-4 md:px-8">
                    <PromoCarousel onPromoClick={(filter) => {
                        toast({
                            title: "Offer Applied! 🎉",
                            description: `Showing best ${filter} for you.`,
                        });
                        onNavigate('browse', { filter });
                    }} />
                </div>

                {/* Categories */}
                <div>
                    <div className="px-4 md:px-8 flex justify-between items-center mb-0">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight">Explore Categories</h2>
                    </div>
                    <CategoryRail onSelect={(id) => {
                        const filterMap: Record<string, string> = {
                            'burger': 'Burgers',
                            'pizza': 'Pizza',
                            'coffee': 'Coffee',
                            'asian': 'Asian',
                            'dessert': 'Dessert'
                        };

                        if (['grocery', 'pharmacy', 'bakery', 'retail'].includes(id)) {
                            onNavigate('grocery', { filter: id });
                        } else if (id === 'food') {
                            onNavigate('browse');
                        } else {
                            // Pass the specific cuisine filter if mapped, otherwise just go to browse
                            onNavigate('browse', { filter: filterMap[id] || id });
                        }
                    }} />
                </div>

                {/* Sections */}

                {/* Deals & Offers */}
                <HorizontalScrollSection
                    title="Deals & Offers 🎉"
                    items={hasOffers}
                    onSeeAll={() => onNavigate('browse')}
                    onSelectRestaurant={onSelectRestaurant}
                />

                <HorizontalScrollSection
                    title="Trending Now 🔥"
                    items={popularRestaurants}
                    onSeeAll={() => onNavigate('browse')}
                    onSelectRestaurant={onSelectRestaurant}
                />

                {/* Recommended Items (Custom Scroll) */}
                <div>
                    <div className="px-4 md:px-8 flex justify-between items-end mb-4">
                        <h2 className="text-xl font-black text-gray-900 tracking-tight">Recommended for You 🥘</h2>
                    </div>
                    <div className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-4 no-scrollbar">
                        {recommendedItems.map((item) => (
                            <motion.div
                                key={`${item.restaurantId}-${item.id}`}
                                className="min-w-[160px] w-[160px] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-all group"
                                onClick={() => {
                                    const r = restaurants.find(r => r.id === item.restaurantId);
                                    if (r) onSelectRestaurant(r);
                                }}
                            >
                                <div className="h-32 overflow-hidden relative">
                                    <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" fallbackType="food" />
                                    {item.isPopular && <span className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">POPULAR</span>}
                                </div>
                                <div className="p-3">
                                    <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h3>
                                    <p className="text-xs text-gray-500 mb-1">{item.restaurantName}</p>
                                    <p className="text-sm font-black text-gray-900">{item.price} LYD</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>


                <HorizontalScrollSection
                    title="Fast & Delicious 🍔"
                    items={fastFood}
                    onSeeAll={() => onNavigate('browse', { filter: 'Fast Food' })}
                    onSelectRestaurant={onSelectRestaurant}
                />

                <HorizontalScrollSection
                    title="Pocket Friendly 💰"
                    items={budgetFriendly}
                    onSeeAll={() => onNavigate('browse')}
                    onSelectRestaurant={onSelectRestaurant}
                />

                <HorizontalScrollSection
                    title="Healthy Choices 🥗"
                    items={healthy}
                    onSeeAll={() => onNavigate('browse', { filter: 'Healthy' })}
                    onSelectRestaurant={onSelectRestaurant}
                />

                <HorizontalScrollSection
                    title="New on Wasil ✨"
                    items={newRestaurants}
                    onSeeAll={() => onNavigate('browse')}
                    onSelectRestaurant={onSelectRestaurant}
                />

                {/* All Restaurants - Vertical List */}
                <div className="px-4 md:px-8 pt-4">
                    <h2 className="text-xl font-black text-gray-900 tracking-tight mb-6">All Restaurants</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {restaurants.map((restaurant) => (
                            <div
                                key={restaurant.id}
                                onClick={() => onSelectRestaurant(restaurant)}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden group flex flex-col"
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <ImageWithFallback src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" fallbackType="restaurant" />
                                    <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg text-xs font-bold text-gray-900 shadow-sm flex items-center gap-1">
                                        <Heart size={12} className="text-gray-400" />
                                    </div>
                                    {restaurant.hasOffer && (
                                        <div className="absolute bottom-3 left-3 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
                                            {restaurant.offerTitle || "Special Offer"}
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="text-lg font-bold text-gray-900">{restaurant.name}</h3>
                                        <div className="flex items-center gap-1 bg-green-50 px-1.5 py-0.5 rounded-md">
                                            <span className="text-xs font-bold text-green-700">{restaurant.rating}</span>
                                            <Star size={10} className="text-green-700 fill-green-700" />
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-3">{restaurant.cuisine} • {restaurant.deliveryTime} min</p>
                                    <div className="mt-auto border-t border-gray-50 pt-3 flex items-center gap-2 text-xs text-gray-400 font-medium">
                                        <MapPin size={12} />
                                        <span>Tripoli Center</span>
                                        <span className="mx-1">•</span>
                                        <span>Delivery: {restaurant.deliveryFee === 0 ? 'Free' : `${restaurant.deliveryFee} LYD`}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
}
