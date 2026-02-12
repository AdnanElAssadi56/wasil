"use client";

import { restaurants, Restaurant } from "@/data/restaurants";
import { Search, MapPin, Star, Clock, ChevronLeft } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { ImageWithFallback } from "../shared/ImageWithFallback";

interface BrowseViewProps {
    initialFilter?: string | null;
    initialSearch?: string | null;
    onSelectRestaurant: (restaurant: Restaurant) => void;
    onBack?: () => void;
}

export function BrowseView({ initialFilter, initialSearch, onSelectRestaurant, onBack }: BrowseViewProps) {
    const [searchQuery, setSearchQuery] = useState(initialSearch || "");
    const [activeCuisine, setActiveCuisine] = useState<string | null>(initialFilter || null);

    useEffect(() => {
        setActiveCuisine(initialFilter || "All");
    }, [initialFilter]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [activeCuisine]);

    useEffect(() => {
        if (initialSearch) {
            setSearchQuery(initialSearch);
        }
    }, [initialSearch]);

    const cuisines = useMemo(() => {
        const uniqueCuisines = new Set(restaurants.map((r) => r.cuisine));
        const list = ["All", "Deals", "Free Delivery", ...uniqueCuisines];
        if (activeCuisine && !list.includes(activeCuisine) && activeCuisine !== "All") {
            list.push(activeCuisine);
        }
        return list;
    }, [activeCuisine]);

    const filteredRestaurants = useMemo(() => {
        return restaurants.filter((r) => {
            const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());

            let matchesFilter = true;
            if (activeCuisine === "Deals") {
                matchesFilter = !!r.hasOffer;
            } else if (activeCuisine === "Free Delivery") {
                matchesFilter = r.deliveryFee === 0;
            } else if (activeCuisine && activeCuisine !== "All") {
                matchesFilter = r.cuisine === activeCuisine || (r.tags?.includes(activeCuisine) ?? false);
            }

            return matchesSearch && matchesFilter;
        });
    }, [searchQuery, activeCuisine]);

    return (
        <div className="pb-32 bg-gray-50/30 min-h-screen">
            {/* Header */}
            <div className="bg-white border-b sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
                    {onBack && (
                        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <ChevronLeft size={24} className="text-gray-900" />
                        </button>
                    )}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search restaurants, cuisines..."
                            className="w-full bg-gray-100 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/10 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
                {activeCuisine && activeCuisine !== "All" && (
                    <div className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between shadow-inner">
                        <div className="flex items-center gap-2">
                            <Star className="fill-yellow-300 text-yellow-300" size={16} />
                            <span className="text-sm font-bold">
                                Filtering: {activeCuisine}
                            </span>
                        </div>
                        <button onClick={() => setActiveCuisine("All")} className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded transition">
                            Clear Filter
                        </button>
                    </div>
                )}
            </div>

            <div className="max-w-7xl mx-auto px-4 py-6">
                {/* Cuisines Slider */}
                <div className="flex gap-2 overflow-x-auto pb-4 mb-4 no-scrollbar">
                    {cuisines.map((cuisine) => (
                        <button
                            key={cuisine}
                            onClick={() => setActiveCuisine(cuisine)}
                            className={`px-4 py-2 rounded-full text-sm font-black tracking-tight whitespace-nowrap transition-all border ${(cuisine === "All" && !activeCuisine) || activeCuisine === cuisine
                                ? "bg-gray-900 text-white border-gray-900 shadow-md"
                                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                                }`}
                        >
                            {cuisine}
                        </button>
                    ))}
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                    {filteredRestaurants.map((restaurant, idx) => (
                        <motion.div
                            key={restaurant.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            onClick={() => onSelectRestaurant(restaurant)}
                            className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden flex flex-col"
                        >
                            <div className="h-44 relative bg-gray-100">
                                <ImageWithFallback
                                    src={restaurant.image}
                                    alt={restaurant.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    fallbackType="restaurant"
                                />
                                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-2 py-1 rounded-xl flex items-center gap-1 shadow-sm">
                                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                    <span className="text-xs font-black">{restaurant.rating}</span>
                                </div>
                                {!restaurant.isOpen && (
                                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                                        <div className="bg-gray-900 text-white px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-widest">Closed</div>
                                    </div>
                                )}
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-black text-gray-900 leading-none">{restaurant.name}</h3>
                                    <span className="text-[10px] bg-green-50 text-green-700 px-2 py-1 rounded-lg font-black uppercase tracking-wider">{restaurant.cuisine}</span>
                                </div>

                                {restaurant.offerCode && (
                                    <div className="bg-orange-100/50 border border-orange-200 rounded-lg p-2 mb-3">
                                        <p className="text-[10px] text-orange-800 font-bold uppercase tracking-wider mb-0.5">Special Offer</p>
                                        <p className="text-xs font-black text-orange-600 flex items-center gap-1">
                                            Use Code: <span className="bg-white px-1.5 py-0.5 rounded border border-orange-200 select-all">{restaurant.offerCode}</span>
                                        </p>
                                    </div>
                                )}

                                <div className="flex items-center gap-4 text-xs font-bold text-gray-400 mt-auto">
                                    <span className="flex items-center gap-1"><Clock size={14} /> {restaurant.deliveryTime} min</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredRestaurants.length === 0 && (
                    <div className="text-center py-20 px-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search size={24} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-black text-gray-900 mb-1">No restaurants found</h3>
                        <p className="text-sm text-gray-400 mb-4">try adjusting your search or filters</p>
                        <button
                            onClick={() => { setActiveCuisine("All"); setSearchQuery(""); }}
                            className="px-6 py-2 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
