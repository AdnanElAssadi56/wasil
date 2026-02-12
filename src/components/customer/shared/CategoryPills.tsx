interface CategoryPillsProps {
    categories: string[];
    activeCategory: string | null;
    onSelect: (category: string | null) => void;
    className?: string;
}

export function CategoryPills({ categories, activeCategory, onSelect, className = "" }: CategoryPillsProps) {
    return (
        <div className={`flex overflow-x-auto gap-2 pb-2 no-scrollbar ${className}`}>
            <button
                onClick={() => onSelect(null)}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeCategory === null
                        ? "bg-gray-900 text-white shadow-md shadow-gray-900/20"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
            >
                All
            </button>
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onSelect(activeCategory === cat ? null : cat)}
                    className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat
                            ? "bg-green-600 text-white shadow-md shadow-green-600/20"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}
