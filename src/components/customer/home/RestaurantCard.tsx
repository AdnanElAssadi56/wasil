import { Restaurant } from "@/data/restaurants";
import { Clock, Star } from "lucide-react";
import { ImageWithFallback } from "../../shared/ImageWithFallback";

interface RestaurantCardProps {
    restaurant: Restaurant;
    onClick: () => void;
}

export function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1 h-full flex flex-col"
        >
            <div className="h-48 rounded-xl overflow-hidden mb-3 relative bg-gray-100">
                <ImageWithFallback
                    src={restaurant.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    alt={restaurant.name}
                    fallbackType="restaurant"
                />
                <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-2 py-1 rounded-lg shadow-sm flex items-center gap-1">
                    <Clock size={12} />
                    <span>{restaurant.avgPrepTime || 20} min</span>
                </div>
                {restaurant.rating >= 4.8 && (
                    <div className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm shadow-green-500/20">
                        POPULAR
                    </div>
                )}
            </div>
            <div className="flex justify-between items-start flex-1">
                <div>
                    <h3 className="font-bold text-gray-900 text-lg line-clamp-1 group-hover:text-green-700 transition-colors">
                        {restaurant.name}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-1">
                        {restaurant.cuisine} • <span className="text-green-600 font-bold">{restaurant.deliveryFee} LYD</span> Delivery
                    </p>
                </div>
                <div className="bg-gray-50 px-2 py-1 rounded-lg text-xs font-bold text-gray-900 flex items-center gap-1 border border-gray-100">
                    <Star size={10} className="fill-yellow-400 text-yellow-400" />
                    {restaurant.rating}
                </div>
            </div>
        </div>
    );
}
