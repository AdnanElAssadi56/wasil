"use client";

import { Restaurant } from "@/data/restaurants";
import { RestaurantCard } from "./RestaurantCard";
import { ArrowRight } from "lucide-react";

interface HorizontalScrollSectionProps {
    title: string;
    items: Restaurant[];
    onSeeAll: () => void;
    onSelectRestaurant: (restaurant: Restaurant) => void;
}

export function HorizontalScrollSection({ title, items, onSeeAll, onSelectRestaurant }: HorizontalScrollSectionProps) {
    if (items.length === 0) return null;

    return (
        <section className="py-4">
            <div className="flex items-center justify-between px-4 md:px-8 mb-4">
                <h2 className="text-xl font-black text-gray-900 tracking-tight">{title}</h2>
                <button
                    onClick={onSeeAll}
                    className="flex items-center gap-1 text-sm font-bold text-green-600 hover:text-green-700 transition-colors"
                >
                    See All <ArrowRight size={16} />
                </button>
            </div>

            <div className="flex gap-4 overflow-x-auto px-4 md:px-8 pb-8 -mx-0 no-scrollbar snap-x">
                {items.map((restaurant) => (
                    <div key={restaurant.id} className="min-w-[280px] md:min-w-[320px] snap-start h-full">
                        <div className="h-full" onClick={() => onSelectRestaurant(restaurant)}>
                            <RestaurantCard restaurant={restaurant} onClick={() => onSelectRestaurant(restaurant)} />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
