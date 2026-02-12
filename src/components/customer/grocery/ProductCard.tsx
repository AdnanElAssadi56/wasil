import { GroceryProduct } from "@/data/groceries";
import { Plus } from "lucide-react";

interface ProductCardProps {
    product: GroceryProduct;
    onAdd: (product: GroceryProduct) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
    return (
        <div className="flex gap-4 p-3 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all group h-full">
            <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 relative">
                <img
                    src={product.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                    alt={product.name}
                />
            </div>
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold text-gray-900 text-sm line-clamp-2 leading-tight mb-1">{product.name}</h4>
                    </div>
                    <p className="text-xs text-gray-400 font-medium">{product.category}</p>
                </div>

                <div className="flex justify-between items-center mt-2">
                    <span className="font-bold text-gray-900">{product.price} LYD</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onAdd(product);
                        }}
                        className="w-8 h-8 rounded-full bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all shadow-sm"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
