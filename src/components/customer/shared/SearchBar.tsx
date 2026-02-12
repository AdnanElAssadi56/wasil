import { Search, Filter, X } from "lucide-react";

interface SearchBarProps {
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
    onFilterClick?: () => void;
    className?: string;
}

export function SearchBar({ value, onChange, placeholder = "Search...", onFilterClick, className = "" }: SearchBarProps) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-gray-100 rounded-full pl-12 pr-10 py-3 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:bg-white transition-all placeholder:text-gray-400 shadow-sm border border-transparent focus:border-green-100"
                />
                {value && (
                    <button
                        onClick={() => onChange("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full bg-gray-200 text-gray-500 hover:bg-gray-300 transition-colors"
                    >
                        <X size={14} />
                    </button>
                )}
            </div>
            {onFilterClick && (
                <button
                    onClick={onFilterClick}
                    className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-600 transition-colors active:scale-95"
                >
                    <Filter size={20} />
                </button>
            )}
        </div>
    );
}
