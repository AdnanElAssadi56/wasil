import { Trash2, Plus, Minus } from "lucide-react";
import { MenuItem } from "@/data/restaurants";
import { GroceryProduct } from "@/data/groceries";

interface CartItemProps {
    item: MenuItem | GroceryProduct;
    quantity: number;
    onUpdateQuantity: (id: string, delta: number) => void;
    onRemove: (id: string) => void;
}

export function CartItem({ item, quantity, onUpdateQuantity, onRemove }: CartItemProps) {
    return (
        <div className="flex gap-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm mb-4">
            <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
            </div>
            <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 line-clamp-1 text-sm">{item.name}</h3>
                    <button
                        onClick={() => onRemove(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
                <div className="flex justify-between items-end">
                    <span className="font-bold text-gray-900">{item.price} LYD</span>
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                        <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-6 h-6 flex items-center justify-center bg-white rounded-md shadow-sm text-gray-600 hover:text-green-600 disabled:opacity-50"
                            disabled={quantity <= 1}
                        >
                            <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{quantity}</span>
                        <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-6 h-6 flex items-center justify-center bg-white rounded-md shadow-sm text-gray-600 hover:text-green-600"
                        >
                            <Plus size={14} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
