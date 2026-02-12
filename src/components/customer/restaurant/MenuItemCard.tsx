import { MenuItem } from "@/data/restaurants";
import { Plus } from "lucide-react";
import { ImageWithFallback } from "../../shared/ImageWithFallback";

interface MenuItemCardProps {
    item: MenuItem;
    onAdd: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onAdd }: MenuItemCardProps) {
    return (
        <div
            onClick={() => onAdd(item)}
            className="group flex gap-4 p-4 rounded-2xl border border-gray-100 bg-white hover:border-green-500/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full relative overflow-hidden"
        >
            {/* Hover Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex-1 flex flex-col justify-between relative z-10">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-gray-900 text-lg mb-1 leading-tight group-hover:text-green-700 transition-colors">
                            {item.name}
                        </h4>
                        {item.isPopular && (
                            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                                Popular
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mt-1">{item.description}</p>
                </div>

                <div className="flex flex-col mt-4">
                    {item.originalPrice && (
                        <span className="text-xs text-gray-400 line-through font-medium mb-0.5">{item.originalPrice} LYD</span>
                    )}
                    <div className="flex justify-between items-end">
                        <span className={`font-black text-xl ${item.originalPrice ? 'text-red-500' : 'text-gray-900'}`}>
                            {item.price} <span className="text-sm font-bold text-gray-400">LYD</span>
                        </span>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onAdd(item);
                            }}
                            className="w-10 h-10 rounded-full bg-gray-50 text-green-600 flex items-center justify-center transition-all shadow-sm group-hover:bg-green-600 group-hover:text-white group-hover:shadow-green-200 group-hover:scale-110"
                        >
                            <Plus size={20} strokeWidth={2.5} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="w-32 h-32 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative shadow-inner">
                <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    fallbackType={getMenuFallbackType(item.category || '', item.name)}
                />
            </div>
        </div>
    );
}

function getMenuFallbackType(category: string, name: string): any {
    const cat = category.toLowerCase();
    const n = name.toLowerCase();

    if (cat.includes('drink') || cat.includes('beverage') || cat.includes('coffee') || cat.includes('tea') || cat.includes('juice') || cat.includes('shake') || cat.includes('smoothie')) return 'drink';
    if (n.includes('coffee') || n.includes('tea') || n.includes('cola') || n.includes('water') || n.includes('juice') || n.includes('drink')) return 'drink';

    if (cat.includes('dessert') || cat.includes('cake') || cat.includes('bakery') || cat.includes('sweet') || cat.includes('ice cream')) return 'bakery';
    if (n.includes('cake') || n.includes('cookie') || n.includes('donut') || n.includes('tart')) return 'bakery';

    return 'food';
}
