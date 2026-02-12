import { ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartFloatingButtonProps {
    count: number;
    total: number;
    onClick: () => void;
}

export function CartFloatingButton({ count, total, onClick }: CartFloatingButtonProps) {
    return (
        <AnimatePresence>
            {count > 0 && (
                <motion.button
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    onClick={onClick}
                    className="fixed bottom-24 md:bottom-6 right-6 z-50 bg-gray-900 text-white shadow-2xl rounded-full p-4 pr-6 flex items-center gap-4 hover:scale-105 active:scale-95 transition-all border border-gray-700"
                >
                    <div className="relative">
                        <div className="bg-green-500 rounded-full p-2 text-white">
                            <ShoppingBag size={24} />
                        </div>
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-gray-900">
                            {count}
                        </span>
                    </div>
                    <div className="flex flex-col items-start leading-none">
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Total</span>
                        <span className="text-lg font-black text-white">{total.toFixed(2)} LYD</span>
                    </div>
                </motion.button>
            )}
        </AnimatePresence>
    );
}
