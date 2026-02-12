import { GroceryStore } from "@/data/groceries";
import { Star, Clock, Truck } from "lucide-react";

interface GroceryStoreCardProps {
    store: GroceryStore;
    onClick: () => void;
}

export function GroceryStoreCard({ store, onClick }: GroceryStoreCardProps) {
    return (
        <div
            onClick={onClick}
            className="flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1 h-full"
        >
            <div className="h-40 rounded-t-2xl overflow-hidden relative bg-gray-100">
                <img
                    src={store.logo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    alt={store.name}
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm text-xs font-bold text-gray-900 flex items-center gap-1">
                    <Clock size={12} /> {store.deliveryTime} min
                </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900 text-lg group-hover:text-green-700 transition-colors">{store.name}</h3>
                    <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
                        <Star size={12} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-bold text-gray-900">{store.rating}</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                    {store.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="mt-auto border-t border-gray-50 pt-3 flex items-center gap-2 text-sm text-gray-500">
                    <Truck size={14} />
                    <span>Dietary Delivery • <span className="text-green-600 font-bold">{store.deliveryFee} LYD</span></span>
                </div>
            </div>
        </div>
    );
}
