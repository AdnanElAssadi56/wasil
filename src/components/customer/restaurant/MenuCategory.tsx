import { MenuItem } from "@/data/restaurants";
import { MenuItemCard } from "./MenuItemCard";

interface MenuCategoryProps {
    title: string;
    items: MenuItem[];
    onAdd: (item: MenuItem) => void;
}

export function MenuCategory({ title, items, onAdd }: MenuCategoryProps) {
    if (items.length === 0) return null;

    return (
        <div className="scroll-mt-24" id={title.toLowerCase()}>
            <h3 className="font-bold text-xl mb-6 text-gray-900 flex items-center gap-3">
                {title}
                <span className="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded-full">{items.length}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map(item => (
                    <MenuItemCard key={item.id} item={item} onAdd={onAdd} />
                ))}
            </div>
        </div>
    );
}
