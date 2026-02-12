import { Order } from "@/data/orders";
import { Clock, User, Truck, Check, ChefHat, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface KDSCardProps {
    order: Order;
    onAction: () => void;
    actionLabel: string;
    variant?: "new" | "preparing" | "ready";
}

export function KDSCard({ order, onAction, actionLabel, variant = "new" }: KDSCardProps) {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            const created = new Date(order.createdAt).getTime();
            const now = new Date().getTime();
            setElapsed(Math.floor((now - created) / 1000 / 60)); // Minutes
        }, 60000);

        // Initial set
        const created = new Date(order.createdAt).getTime();
        const now = new Date().getTime();
        setElapsed(Math.floor((now - created) / 1000 / 60));

        return () => clearInterval(interval);
    }, [order.createdAt]);

    const isLate = elapsed > 20;

    return (
        <div className={`bg-white rounded-xl shadow-sm border-l-4 overflow-hidden hover:shadow-md transition-shadow ${variant === "new" ? "border-l-orange-500" :
                variant === "preparing" ? "border-l-blue-500" :
                    "border-l-green-500"
            }`}>
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-gray-900 text-lg">#{order.id.slice(-4)}</span>
                        {variant === "new" && (
                            <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded animate-pulse">
                                NEW
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 font-medium">
                        <User size={12} />
                        {order.customerName.split(" ")[0]}
                    </div>
                </div>

                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border ${isLate ? "bg-red-50 border-red-100 text-red-600" : "bg-white border-gray-200 text-gray-600"
                    }`}>
                    <Clock size={14} />
                    <span className="font-mono font-bold">{elapsed}m</span>
                </div>
            </div>

            {/* Items */}
            <div className="p-4 space-y-3">
                {order.items.map((item, i) => (
                    <div key={i} className="flex gap-3 text-sm">
                        <span className="font-bold text-gray-900 w-6 text-right">{item.quantity}x</span>
                        <span className="text-gray-700 font-medium flex-1 leading-snug">{item.name}</span>
                    </div>
                ))}
            </div>

            {/* Footer / Actions */}
            <div className="p-3 bg-gray-50 border-t border-gray-100 flex gap-2">
                {variant !== "ready" && (
                    <button
                        onClick={onAction}
                        className={`flex-1 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${variant === "new"
                                ? "bg-orange-500 text-white hover:bg-orange-600 shadow-orange-200"
                                : "bg-blue-500 text-white hover:bg-blue-600 shadow-blue-200"
                            } shadow-lg`}
                    >
                        {variant === "new" ? <ChefHat size={18} /> : <Check size={18} />}
                        {actionLabel}
                    </button>
                )}

                {variant === "ready" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-2 text-green-600 bg-green-50 rounded-lg border border-green-100">
                        <div className="flex items-center gap-1 font-bold text-sm">
                            <Truck size={16} />
                            {order.driverId ? "Driver Assigned" : "Finding Driver..."}
                        </div>
                        {order.driverId && <span className="text-xs opacity-75">Arriving in 3m</span>}
                    </div>
                )}
            </div>
        </div>
    );
}
