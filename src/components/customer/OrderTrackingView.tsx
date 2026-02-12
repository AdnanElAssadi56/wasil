"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Clock, MapPin, Package, Phone, ShoppingBag, User, Home, X } from "lucide-react";
import { useEffect, useState } from "react";
import { OrderHistoryItem } from "@/hooks/usePersistedCart";

interface OrderTrackingViewProps {
    orders: OrderHistoryItem[];
    onBack: () => void;
    onUpdateStatus?: (id: string, status: any) => void;
}

export function OrderTrackingView({ orders, onBack, onUpdateStatus }: OrderTrackingViewProps) {
    const [now, setNow] = useState(Date.now());

    // Find active order (not Delivered or Cancelled)
    const activeOrder = orders.find(o => o.status !== 'Delivered' && o.status !== 'Cancelled');

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Update timer for progress
    useEffect(() => {
        if (!activeOrder) return;
        const interval = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(interval);
    }, [activeOrder]);

    const pastOrders = orders.filter(o => o.id !== activeOrder?.id);

    return (
        <div className="min-h-screen bg-white pb-20 flex flex-col">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-md px-4 py-4 fixed top-0 w-full z-50 border-b border-gray-100 flex items-center justify-between">
                <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <ArrowLeft className="text-gray-900" />
                </button>
                <div className="flex-1 text-center pr-10"> {/* pr-10 balances the back button width */}
                    <h1 className="text-lg font-bold text-gray-900">
                        {activeOrder ? "Tracking Order" : "My Orders"}
                    </h1>
                </div>
            </div>

            {/* Spacer for fixed header */}
            <div className="h-16"></div>

            {/* Active Order Section - Main Focus */}
            {activeOrder && (
                <div className="flex-1 flex flex-col relative w-full mb-8">
                    <ActiveTrackingView order={activeOrder} onUpdateStatus={onUpdateStatus} now={now} />
                </div>
            )}

            {/* History Section */}
            <div className={`px-4 max-w-3xl mx-auto w-full ${activeOrder ? "py-8 bg-gray-50 rounded-t-3xl shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] relative z-20 -mt-6" : "pt-4"}`}>
                <div className="flex items-center justify-between mb-4 px-2">
                    <h2 className="text-lg font-bold text-gray-900">Past Orders</h2>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{pastOrders.length}</span>
                </div>
                <OrderHistoryList orders={pastOrders} />
            </div>
        </div>
    );
}

function ActiveTrackingView({ order, onUpdateStatus, now }: { order: OrderHistoryItem, onUpdateStatus?: (id: string, status: any) => void, now: number }) {
    // Calculate step based on time elapsed since order
    const elapsedSeconds = (now - new Date(order.date).getTime()) / 1000;

    // Configurable duration for demo purposes
    const PREP_TIME = 4; // seconds
    const DRIVE_TIME = 8; // seconds
    const TOTAL_TIME = PREP_TIME + DRIVE_TIME;

    let statusStep = 1;
    if (elapsedSeconds > TOTAL_TIME) statusStep = 4; // Arriving/Delivered
    else if (elapsedSeconds > PREP_TIME) statusStep = 3; // On the way
    else if (elapsedSeconds > 2) statusStep = 2; // Preparing

    // Auto-complete order when time is up + buffer
    useEffect(() => {
        if (elapsedSeconds > TOTAL_TIME + 2 && onUpdateStatus) {
            onUpdateStatus(order.id, 'Delivered');
        }
    }, [elapsedSeconds, order.id, onUpdateStatus, TOTAL_TIME]);

    const steps = [
        { id: 1, label: "Confirmed", icon: CheckCircle },
        { id: 2, label: "Preparing", icon: Package },
        { id: 3, label: "On the way", icon: MapPin },
        { id: 4, label: "Arrived", icon: Home }
    ];

    return (
        <div className="w-full flex flex-col items-center">
            {/* Map Simulation - Large and Centered */}
            <div className="relative w-full h-[50vh] md:h-[60vh] bg-slate-50 overflow-hidden flex items-center justify-center border-b border-gray-100">
                <div className="absolute inset-0 opacity-40"
                    style={{
                        backgroundImage: "radial-gradient(#cbd5e1 1.5px, transparent 1.5px)",
                        backgroundSize: "24px 24px"
                    }}>
                </div>

                {/* Visual Path - Simple Curve for Mobile Verticality */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice">
                    {/* Road */}
                    <path
                        d="M 200 550 Q 50 300 200 100"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="16"
                        strokeLinecap="round"
                    />
                    {/* Active Route */}
                    <path
                        d="M 200 550 Q 50 300 200 100"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="6"
                        strokeDasharray="12 12"
                        className="animate-pulse"
                    />
                    {/* Start Dot */}
                    <circle cx="200" cy="550" r="8" fill="#e2e8f0" />
                    {/* End Dot */}
                    <circle cx="200" cy="100" r="8" fill="#10b981" />
                </svg>

                {/* Map Markers Wrapper - Relative to container */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                    {/* Store (Bottom) */}
                    <div className="absolute left-1/2 bottom-[8%] -translate-x-1/2 flex flex-col items-center gap-2">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl text-orange-500 border-2 border-orange-100 z-10">
                            <Package size={20} />
                        </div>
                        <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold shadow-sm text-gray-500 border border-gray-100">Store</span>
                    </div>

                    {/* Home (Top) */}
                    <div className="absolute left-1/2 top-[12%] -translate-x-1/2 flex flex-col items-center gap-2">
                        <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center shadow-xl text-white ring-4 ring-green-100 z-10">
                            <Home size={24} />
                        </div>
                        <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold shadow-sm text-gray-500 border border-gray-100">You</span>
                    </div>

                    {/* Driver - Animated along path roughly */}
                    <motion.div
                        initial={false}
                        animate={{
                            left: statusStep >= 3 ? "50%" : statusStep >= 2 ? "25%" : "50%",
                            top: statusStep >= 3 ? "12%" : statusStep >= 2 ? "45%" : "85%",
                            scale: statusStep >= 4 ? 0 : 1
                        }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="absolute w-16 h-16 -ml-8 -mt-8 flex items-center justify-center z-20"
                    >
                        <div className="relative">
                            <div className="w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border-2 border-green-500 z-20 relative text-2xl">
                                🛵
                            </div>
                            {/* Ping animation */}
                            <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-30"></div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Tracking Status Card - Overlapping Map */}
            <div className="w-full max-w-md px-4 -mt-16 relative z-30">
                <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-gray-100">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h2 className="font-bold text-xl text-gray-900">Arriving in {Math.max(0, Math.ceil((TOTAL_TIME - elapsedSeconds) / 60))} min</h2>
                            </div>
                            <p className="text-gray-400 text-sm">{order.storeName}</p>
                        </div>
                        <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600 animate-pulse">
                            <Clock size={20} />
                        </div>
                    </div>

                    {/* Stepper */}
                    <div className="flex justify-between items-center relative mb-2">
                        {/* Background Line */}
                        <div className="absolute top-3 left-2 right-2 h-1 bg-gray-100 -z-10 rounded-full" />
                        {/* Active Line (simplified for demo) */}
                        <div className="absolute top-3 left-2 h-1 bg-green-500 -z-10 rounded-full transition-all duration-1000" style={{ width: `${((statusStep - 1) / 3) * 100}%` }} />

                        {steps.map((step) => {
                            const isActive = statusStep >= step.id;
                            return (
                                <div key={step.id} className="flex flex-col items-center gap-2 w-1/4">
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300 z-10 ${isActive ? "bg-green-500 border-green-500" : "bg-white border-gray-200"}`}>
                                        {isActive && <CheckCircle size={12} className="text-white" />}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div className="flex justify-between text-[10px] font-medium text-gray-400 px-0">
                        <span className="text-center w-1/4">Confirmed</span>
                        <span className="text-center w-1/4">Preparing</span>
                        <span className="text-center w-1/4">On way</span>
                        <span className="text-center w-1/4">Arrived</span>
                    </div>

                    {/* Driver Mini Card */}
                    {statusStep >= 3 && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                                    <User size={24} className="text-gray-400 mt-2" />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">Ahmed</p>
                                    <p className="text-xs text-gray-500">4.9 ★ • Toyota Camry</p>
                                </div>
                            </div>
                            <button className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 hover:bg-green-200 transition-colors">
                                <Phone size={18} />
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}

function OrderHistoryList({ orders }: { orders: OrderHistoryItem[] }) {
    if (orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center opacity-60">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 text-gray-300">
                    <ShoppingBag size={24} />
                </div>
                <p className="text-gray-500 font-medium">No past orders yet</p>
            </div>
        );
    }

    return (
        <div className="space-y-3 pb-safe">
            {orders.map(order => (
                <div key={order.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-green-200 transition-colors duration-200">
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${order.status === 'Delivered' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
                            <ShoppingBag size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm">{order.storeName || "Wasil Order"}</h3>
                            <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                                <span>{new Date(order.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                                <span>•</span>
                                <span>{order.items.length} items</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                        <span className="font-bold text-gray-900 text-sm">{order.total.toFixed(0)} <span className="text-[10px] font-normal text-gray-400">LYD</span></span>
                        <div className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            {order.status === 'Delivered' && <CheckCircle size={10} />}
                            {order.status}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
