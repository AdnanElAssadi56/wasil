import { Restaurant } from "@/data/restaurants";
import { RestaurantCard } from "./RestaurantCard";

interface RestaurantListProps {
    restaurants: Restaurant[];
    onSelect: (restaurant: Restaurant) => void;
    title?: string;
    actionLabel?: string;
    onAction?: () => void;
}

export function RestaurantList({ restaurants, onSelect, title, actionLabel, onAction }: RestaurantListProps) {
    if (restaurants.length === 0) {
        return (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500 font-medium">No restaurants found matching your criteria.</p>
            </div>
        );
    }

    return (
        <section>
            {(title || actionLabel) && (
                <div className="flex justify-between items-center mb-4 px-1">
                    {title && <h2 className="text-lg font-bold text-gray-900">{title}</h2>}
                    {actionLabel && onAction && (
                        <button
                            onClick={onAction}
                            className="text-sm font-bold text-green-600 hover:text-green-700 hover:underline transition-colors"
                        >
                            {actionLabel}
                        </button>
                    )}
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {restaurants.map((r) => (
                    <RestaurantCard key={r.id} restaurant={r} onClick={() => onSelect(r)} />
                ))}
            </div>
        </section>
    );
}
