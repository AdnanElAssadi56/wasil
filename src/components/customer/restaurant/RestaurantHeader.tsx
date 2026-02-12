import { Restaurant } from "@/data/restaurants";
import { ChevronLeft, Star, Clock, MapPin } from "lucide-react";
import { ImageWithFallback } from "../../shared/ImageWithFallback";

interface RestaurantHeaderProps {
    restaurant: Restaurant;
    onBack: () => void;
}

export function RestaurantHeader({ restaurant, onBack }: RestaurantHeaderProps) {
    return (
        <div className="relative h-72 md:h-80 overflow-hidden group">
            <button
                onClick={onBack}
                className="absolute top-6 left-6 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-900 shadow-lg hover:scale-105 transition-transform hover:bg-white"
            >
                <ChevronLeft size={24} />
            </button>
            <ImageWithFallback
                src={restaurant.image}
                alt={restaurant.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                fallbackType="restaurant"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white max-w-7xl mx-auto w-full">
                <h1 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">{restaurant.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm font-bold opacity-90">
                    <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-white/10 text-white">
                        <Star size={16} className="fill-yellow-400 text-yellow-400" />
                        {restaurant.rating}
                    </span>
                    <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">
                        <Clock size={16} className="text-gray-300" />
                        {restaurant.avgPrepTime || 20} min
                    </span>
                    <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">
                        <MapPin size={16} className="text-gray-300" />
                        {restaurant.distance || 1.5} km
                    </span>
                    <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">
                        Delivery: {restaurant.deliveryFee} LYD
                    </span>
                </div>
            </div>
        </div>
    );
}
