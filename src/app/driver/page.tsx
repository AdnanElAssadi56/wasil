"use client";

import { drivers } from "@/data/drivers";
import { activeOrders, Order } from "@/data/orders";
import { restaurants } from "@/data/restaurants";
import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Map from "@/components/Map";
import DriverWalletView from "@/components/driver/DriverWalletView";
import DriverEarningsView from "@/components/driver/DriverEarningsView";
import DriverHUD from "@/components/driver/DriverHUD";
import { usePersistedCredits } from "@/hooks/usePersistedCredits";
import { usePersistedDriverData } from "@/hooks/usePersistedDriverData";
import { generateRandomOrder } from "@/utils/orderGenerator";
import { ArrowLeft, Bell, ChevronRight, DollarSign, MapPin, Menu, Navigation, Shield, Star, Wallet, X, Zap, SkipBack, SkipForward, Power, Flame, Store, Clock, Package, Phone, Ticket, TrendingUp, CheckCircle2 } from "lucide-react";

// ─── STATE MACHINE ───
type DriverState =
    | "offline"
    | "online"
    | "incoming"
    | "navigating_pickup"
    | "at_restaurant"
    | "navigating_dropoff"
    | "confirm_delivery"
    | "completed";

const STATE_LABELS: Record<DriverState, string> = {
    offline: "Offline",
    online: "Online",
    incoming: "Incoming Order",
    navigating_pickup: "Navigating to Pickup",
    at_restaurant: "At Restaurant",
    navigating_dropoff: "Navigating to Dropoff",
    confirm_delivery: "Confirm Delivery",
    completed: "Completed",
};

const STATE_ORDER: DriverState[] = [
    "offline", "online", "incoming", "navigating_pickup",
    "at_restaurant", "navigating_dropoff", "confirm_delivery", "completed"
];

// ─── COMPONENT ───
export default function DriverPage() {
    const driver = drivers[0]; // Ahmed
    // State
    const [state, setState] = useState<DriverState>("offline"); // offline, online, incoming, navigating_pickup, at_restaurant, navigating_dropoff, confirm_delivery, completed
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [showWallet, setShowWallet] = useState(false);
    const [showEarnings, setShowEarnings] = useState(false);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [showHeatmap, setShowHeatmap] = useState(false);

    const [otpInput, setOtpInput] = useState(["", "", "", "", "", ""]);
    const [otpError, setOtpError] = useState(false);
    const [otpSuccess, setOtpSuccess] = useState(false);

    const { credits, setCredits, addTransaction, history: creditsHistory } = usePersistedCredits(driver.creditBalance); // Rename history to creditsHistory
    const { todayEarnings, todayDeliveries, addTrip, tripHistory } = usePersistedDriverData(driver.todayEarnings, driver.todayDeliveries);

    // Available Orders State (Mutable for infinite scroll)
    const [availableOrders, setAvailableOrders] = useState<Order[]>([]);

    // Initialize & Infinite Generator
    useEffect(() => {
        // Initial Load
        if (availableOrders.length === 0) {
            const pending = activeOrders.filter(o => o.status === "PENDING");
            if (pending.length > 0) setAvailableOrders(pending);
            else setAvailableOrders([generateRandomOrder(`init-${Date.now()}`)]);
        }

        // Generator Loop
        const interval = setInterval(() => {
            setAvailableOrders(prev => {
                // IMMEDIATE Refill if empty
                if (prev.length === 0) {
                    return [
                        generateRandomOrder(`gen-${Date.now()}-1`),
                        generateRandomOrder(`gen-${Date.now()}-2`),
                        generateRandomOrder(`gen-${Date.now()}-3`)
                    ];
                }
                // Keep between 3 and 10 orders
                if (prev.length < 5) {
                    const newOrder = generateRandomOrder(`gen-${Date.now()}`);
                    return [...prev, newOrder];
                }
                return prev;
            });
        }, 3000); // Check every 3s (faster)

        return () => clearInterval(interval);
    }, [availableOrders.length]);

    const handleRedeem = (amount: number) => {
        setCredits((prev: number) => prev + amount);
        addTransaction({ type: 'redemption', amount, label: 'Voucher Redeem' });
    };

    // Timer for navigation states
    useEffect(() => {
        if (state === "navigating_pickup" || state === "navigating_dropoff") {
            const interval = setInterval(() => setElapsedSeconds(s => s + 1), 1000);
            return () => clearInterval(interval);
        }
        setElapsedSeconds(0);
    }, [state]);

    // Get restaurant for selected order
    const orderRestaurant = restaurants.find(r => r.id === selectedOrder?.restaurantId);

    // ─── OTP HANDLING (uses real OTP from order data) ───
    const handleOtpChange = useCallback((index: number, value: string) => {
        if (/^\d?$/.test(value)) {
            const newOtp = [...otpInput];
            newOtp[index] = value;
            setOtpInput(newOtp);
            setOtpError(false);

            // Auto-focus next input
            if (value && index < 5) {
                const nextInput = document.getElementById(`otp-${index + 1}`);
                nextInput?.focus();
            }

            // Auto-submit when all filled
            const fullOtp = newOtp.join("");
            if (fullOtp.length === 6 && selectedOrder?.otp) {
                if (fullOtp === selectedOrder.otp) {
                    setOtpSuccess(true);
                    // Deduct credit
                    setCredits((prev: number) => Math.max(0, prev - 1));
                    addTransaction({ type: 'deduction', amount: 1, label: `Delivery #${selectedOrder.id}` });
                    setTimeout(() => setState("completed"), 800);
                } else {
                    setOtpError(true);
                    setTimeout(() => {
                        setOtpError(false);
                        setOtpInput(["", "", "", "", "", ""]);
                        document.getElementById("otp-0")?.focus();
                    }, 1200);
                }
            }
        }
    }, [otpInput, selectedOrder, addTransaction, setCredits]);

    const handleOtpKeyDown = useCallback((index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !otpInput[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            prevInput?.focus();
        }
    }, [otpInput]);

    // ─── PITCH CONTROLS ───
    const currentStateIndex = STATE_ORDER.indexOf(state);
    const goToState = (newState: DriverState) => {
        if (newState === "incoming" || newState === "navigating_pickup" || newState === "at_restaurant" ||
            newState === "navigating_dropoff" || newState === "confirm_delivery" || newState === "completed") {
            if (!selectedOrder) setSelectedOrder(availableOrders[0] || activeOrders[0]);
        }
        setOtpInput(["", "", "", "", "", ""]);
        setOtpError(false);
        setOtpSuccess(false);
        setState(newState);
    };

    const handleAcceptOrder = (order: typeof activeOrders[0]) => {
        setSelectedOrder(order);
        setState("incoming");
    };

    // ─── MAP CONFIG (Memoized to prevent re-renders on timer tick) ───
    const mapConfig = useMemo(() => {
        const driverPos: [number, number] = [driver.lat, driver.lng];
        const restaurantPos: [number, number] = orderRestaurant ? [orderRestaurant.lat, orderRestaurant.lng] : driverPos;
        const customerPos: [number, number] = selectedOrder ? [selectedOrder.deliveryLat, selectedOrder.deliveryLng] : driverPos;

        switch (state) {
            case "offline":
                return { center: driverPos, zoom: 13, showDrivers: false, showRestaurants: false, elapsedSeconds, showHeatmap };
            case "online":
                return { center: driverPos, zoom: 13, showDrivers: true, showRestaurants: true, elapsedSeconds, showHeatmap };
            case "incoming":
                return {
                    center: restaurantPos, zoom: 14, showDrivers: true, showRestaurants: false,
                    activeOrder: { restaurantId: selectedOrder?.restaurantId || "", deliveryLat: customerPos[0], deliveryLng: customerPos[1], driverId: driver.id },
                    trackingStep: 1,
                    elapsedSeconds
                };
            case "navigating_pickup":
                return {
                    center: restaurantPos, zoom: 14, showDrivers: true, showRestaurants: false,
                    activeOrder: { restaurantId: selectedOrder?.restaurantId || "", deliveryLat: customerPos[0], deliveryLng: customerPos[1], driverId: driver.id },
                    trackingStep: 2,
                    elapsedSeconds
                };
            case "at_restaurant":
                return {
                    center: restaurantPos, zoom: 15, showDrivers: false, showRestaurants: false,
                    activeOrder: { restaurantId: selectedOrder?.restaurantId || "", deliveryLat: customerPos[0], deliveryLng: customerPos[1], driverId: driver.id },
                    trackingStep: 3,
                    elapsedSeconds
                };
            case "navigating_dropoff":
                return {
                    center: customerPos, zoom: 14, showDrivers: true, showRestaurants: false,
                    activeOrder: { restaurantId: selectedOrder?.restaurantId || "", deliveryLat: customerPos[0], deliveryLng: customerPos[1], driverId: driver.id },
                    trackingStep: 4,
                    elapsedSeconds
                };
            case "confirm_delivery":
            case "completed":
                return {
                    center: customerPos, zoom: 15, showDrivers: false, showRestaurants: false,
                    activeOrder: { restaurantId: selectedOrder?.restaurantId || "", deliveryLat: customerPos[0], deliveryLng: customerPos[1], driverId: driver.id },
                    trackingStep: 5,
                    elapsedSeconds
                };
            default:
                return { center: driverPos, zoom: 13, elapsedSeconds };
        }
    }, [state, driver, orderRestaurant, selectedOrder, elapsedSeconds, showHeatmap]);

    return (
        <div className="flex flex-col h-screen overflow-hidden bg-gray-100 pt-16">
            {/* ═══ MAP LAYER (always present, fades when offline) ═══ */}
            <div className={`absolute inset-0 transition-all duration-700 ${state === "offline" ? "opacity-30 blur-sm grayscale" : "opacity-100"}`}>
                <Map {...mapConfig} />
            </div>

            {/* Heatmap Toggle (Top Left) */}
            {state === "online" && (
                <div className="absolute top-20 left-4 z-40">
                    <button
                        onClick={() => setShowHeatmap(!showHeatmap)}
                        className={`group flex items-center gap-2 px-4 py-2 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 ${showHeatmap
                            ? "bg-orange-500 text-white ring-4 ring-orange-500/30"
                            : "bg-white/90 text-gray-600 hover:bg-white"
                            }`}
                    >
                        <Flame size={18} className={showHeatmap ? "animate-pulse" : ""} />
                        <span className="font-bold text-sm">Heatmap</span>
                        {showHeatmap && <span className="text-xs bg-white/20 px-1.5 py-0.5 rounded text-white font-mono">ON</span>}
                    </button>
                    {showHeatmap && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-2 bg-black/80 backdrop-blur text-white text-[10px] p-2 rounded-xl border border-white/10 max-w-[150px]"
                        >
                            High demand detected in Tripoli Central and Ben Ashour.
                        </motion.div>
                    )}
                </div>
            )}

            {/* ═══ STATUS BAR (online states only) ═══ */}
            <AnimatePresence>
                {state !== "offline" && state !== "completed" && (
                    <motion.div
                        initial={{ y: -60, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -60, opacity: 0 }}
                        className="fixed top-20 left-4 right-4 z-50 flex justify-center"
                    >
                        <div className="bg-gray-900/90 backdrop-blur-xl rounded-2xl px-4 py-3 md:px-6 md:py-4 flex items-center justify-between shadow-2xl border border-white/10 w-full max-w-md pointer-events-auto">
                            {/* Left: Status (Click to go Offline) */}
                            <button
                                onClick={() => setState("offline")}
                                className="flex items-center gap-2 md:gap-3 group hover:bg-white/5 rounded-xl pr-3 py-1.5 transition-all cursor-pointer"
                            >
                                <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
                                <span className="font-bold text-sm md:text-base text-white group-hover:text-red-400 transition-colors">Online</span>
                                <Power size={14} className="text-white opacity-0 group-hover:opacity-100 group-hover:text-red-400 transition-all -ml-2 group-hover:ml-0" />
                            </button>

                            {/* Center: Earnings */}
                            <button
                                onClick={() => setShowEarnings(true)}
                                className="flex flex-col items-center leading-none mx-2 md:mx-4 group cursor-pointer active:scale-95 transition-transform"
                            >
                                <span className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest mb-1 group-hover:text-green-400 transition-colors">Today's Earnings</span>
                                <span className="text-2xl md:text-3xl font-black text-white group-hover:scale-105 transition-transform tracking-tight">{todayEarnings.toFixed(2)} <span className="text-xs md:text-sm font-bold text-gray-500">LYD</span></span>
                            </button>

                            {/* Right: Credits */}
                            <button
                                onClick={() => setShowWallet(true)}
                                className="flex items-center gap-1.5 hover:bg-white/10 p-2 rounded-xl transition-all active:scale-95 cursor-pointer border border-transparent hover:border-white/10"
                            >
                                <Ticket size={14} className="text-blue-400" />
                                <span className="font-bold text-sm md:text-base text-blue-200">{credits} CR</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showWallet && (
                    <div className="fixed inset-0 z-[70]">
                        <DriverWalletView
                            onClose={() => setShowWallet(false)}
                            credits={credits}
                            onRedeem={handleRedeem}
                            transactions={creditsHistory}
                        />
                    </div>
                )}
                {showEarnings && (
                    <div className="fixed inset-0 z-[70]">
                        <DriverEarningsView
                            onClose={() => setShowEarnings(false)}
                            earnings={todayEarnings}
                            deliveries={todayDeliveries}
                            history={tripHistory}
                        />
                    </div>
                )}
            </AnimatePresence>

            {state !== 'confirm_delivery' && (
                <DriverHUD
                    state={state}
                    order={selectedOrder}
                    elapsedSeconds={elapsedSeconds}
                    onAction={() => {
                        if (state === 'navigating_pickup') setState('at_restaurant');
                        else if (state === 'at_restaurant') setState('navigating_dropoff');
                        else if (state === 'navigating_dropoff') setState('confirm_delivery');
                    }}
                />
            )}

            <AnimatePresence mode="wait">
                {/* ─── 1. OFFLINE SCREEN ─── */}
                {state === "offline" && (
                    <motion.div
                        key="offline"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="absolute inset-0 z-50 flex flex-col items-center justify-center px-6 bg-gray-900 text-white"
                    >
                        {/* Background Effects */}
                        <div className="absolute inset-0 overflow-hidden">
                            <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-purple-500/10 rounded-full blur-[100px]" />
                            <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-blue-500/10 rounded-full blur-[100px]" />
                            <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Map_of_Tripoli.jpg')] opacity-10 bg-cover bg-center grayscale mix-blend-overlay" />
                        </div>

                        {/* Driver Avatar & Greeting */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                            className="relative z-10 text-center mb-12"
                        >
                            <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-white/10 shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                                <img src={driver.image} alt={driver.name} className="w-full h-full object-cover" />
                            </div>
                            <h1 className="text-4xl font-black text-white mb-2 tracking-tight">Hey, {driver.name.split(" ")[0]} <span className="text-3xl">👋</span></h1>
                            <p className="text-gray-400 font-medium text-lg">Ready to make money?</p>
                        </motion.div>

                        {/* Go Online Button */}
                        <motion.button
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.35 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setState("online")}
                            className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 text-white py-4 px-12 rounded-full font-bold text-lg shadow-[0_0_30px_rgba(34,197,94,0.3)] flex items-center gap-3 group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/20 to-green-500/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                            <span className="tracking-widest uppercase text-sm">Go Online</span>
                            <Power size={18} className="text-green-400 group-hover:text-white transition-colors" />
                        </motion.button>

                        {/* Stats Summary */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="relative z-10 mt-12 flex gap-12"
                        >
                            <div className="text-center">
                                <p className="text-2xl font-black text-white">{todayDeliveries}</p>
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Trips</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-black text-green-400">{todayEarnings.toFixed(2)}</p>
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">LYD</p>
                            </div>
                        </motion.div>

                    </motion.div>
                )}


            </AnimatePresence>

            {/* ─── 2. AVAILABLE ORDERS (Job Board) ─── */}
            <AnimatePresence>
                {state === "online" && availableOrders.length > 0 && !selectedOrder && !showWallet && !showEarnings && (
                    <motion.div
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "100%", opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="absolute bottom-6 left-0 right-0 z-40 px-4"
                    >
                        <div className="flex items-center justify-between mb-4 px-2">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-8 bg-green-500 rounded-full" />
                                <div>
                                    <h3 className="font-black text-gray-900 text-lg leading-none">Available Jobs</h3>
                                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{availableOrders.length} nearby</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x px-1">
                            {availableOrders.map(order => {
                                const restaurant = restaurants.find(r => r.id === order.restaurantId);
                                return (
                                    <div
                                        key={order.id}
                                        onClick={() => handleAcceptOrder(order)}
                                        className="min-w-[320px] bg-white rounded-[24px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 snap-center relative overflow-hidden group cursor-pointer active:scale-95 transition-transform"
                                    >
                                        {/* Header */}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
                                                {restaurant?.image ? (
                                                    <img src={restaurant.image} className="w-full h-full object-cover" alt="" />
                                                ) : (
                                                    <Store size={20} className="text-gray-400" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-gray-900 leading-tight">{order.restaurantName}</h4>
                                                <p className="text-xs text-gray-500 flex items-center gap-1">
                                                    <MapPin size={10} /> {order.items.length} items • 2.4km
                                                </p>
                                            </div>
                                            <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg font-black text-sm">
                                                {order.deliveryFee} LYD
                                            </div>
                                        </div>

                                        {/* Route Line */}
                                        <div className="relative pl-4 border-l-2 border-gray-100 mb-4 space-y-2">
                                            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-gray-900 border-2 border-white" />
                                            <div className="absolute -left-[5px] bottom-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white" />

                                            <p className="text-xs font-medium text-gray-600 truncate">{order.restaurantName}</p>
                                            <p className="text-xs font-medium text-gray-900 truncate">{order.deliveryAddress}</p>
                                        </div>

                                        {/* Action */}
                                        <div className="w-full py-3 rounded-xl bg-gray-900 text-white font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-gray-800 transition-colors">
                                            Review Order <ChevronRight size={16} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}

                {/* ─── 3. INCOMING ORDER (Full Screen Overlay) ─── */}
                {
                    state === "incoming" && selectedOrder && (
                        <motion.div
                            key="incoming"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="absolute inset-0 z-50 flex flex-col justify-end pb-8 px-4 bg-black/60 backdrop-blur-sm"
                        >
                            {/* Restaurant Info Card */}
                            <div className="bg-white rounded-[32px] p-6 shadow-2xl overflow-hidden relative">
                                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-green-500 to-green-600 animate-pulse" />

                                <div className="flex flex-col items-center text-center mb-8">
                                    <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center overflow-hidden mb-4 shadow-lg ring-4 ring-white">
                                        {orderRestaurant?.image ? (
                                            <img src={orderRestaurant.image} className="w-full h-full object-cover" alt="" />
                                        ) : (
                                            <Store size={32} className="text-gray-400" />
                                        )}
                                    </div>
                                    <h2 className="text-2xl font-black text-gray-900 mb-1">{selectedOrder.restaurantName}</h2>
                                    <div className="flex items-center gap-2 text-gray-500 font-medium text-sm bg-gray-100 px-3 py-1 rounded-full">
                                        <Clock size={14} />
                                        <span>~{selectedOrder.estimatedDeliveryMin || 15} min</span>
                                        <span>•</span>
                                        <MapPin size={14} />
                                        <span>2.3 km</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-green-50 p-5 rounded-3xl border border-green-100 text-center">
                                        <p className="text-xs text-green-600/70 font-bold uppercase tracking-wider mb-1">You Earn</p>
                                        <p className="text-4xl font-black text-green-700">{selectedOrder.deliveryFee} <span className="text-xl">LYD</span></p>
                                    </div>
                                    <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100 text-center flex flex-col items-center justify-center">
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Dropoff</p>
                                        <p className="text-sm font-bold text-gray-900 leading-tight">{selectedOrder.deliveryAddress.split(',')[0]}</p>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => {
                                            setSelectedOrder(null);
                                            setState("online");
                                        }}
                                        className="w-16 h-16 rounded-full bg-gray-100 text-gray-500 font-bold flex items-center justify-center hover:bg-gray-200 transition-colors"
                                    >
                                        <X size={24} />
                                    </button>
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setState("navigating_pickup")}
                                        className="flex-1 rounded-full bg-green-600 text-white font-bold text-xl shadow-xl shadow-green-600/30 flex items-center justify-center gap-3 relative overflow-hidden group"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600" />
                                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                                        <div className="relative flex items-center gap-2">
                                            <span>Accept Order</span>
                                            <ChevronRight size={24} className="animate-bounce-x" />
                                        </div>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    )
                }

                {/* ─── 7. CONFIRM DELIVERY (OTP) ─── */}
                {
                    state === "confirm_delivery" && selectedOrder && (
                        <motion.div
                            key="otp"
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="absolute bottom-0 left-0 right-0 z-40"
                        >
                            <div className="bg-white rounded-t-[28px] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] w-full">
                                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3" />

                                <div className="p-8 text-center">
                                    <div className={`w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center transition-all duration-300 ${otpSuccess ? "bg-green-100 scale-110" : otpError ? "bg-red-100 animate-[shake_0.3s_ease]" : "bg-gray-100"}`}>
                                        {otpSuccess ? (
                                            <CheckCircle2 size={32} className="text-green-600" />
                                        ) : (
                                            <Package size={28} className={otpError ? "text-red-500" : "text-gray-400"} />
                                        )}
                                    </div>

                                    <h2 className="text-2xl font-black text-gray-900 mb-1">Delivery Code</h2>
                                    <p className="text-gray-500 mb-8">Ask {selectedOrder.customerName} for the 6-digit code</p>

                                    {/* OTP Inputs */}
                                    <div className="flex justify-center gap-2 sm:gap-3 mb-6">
                                        {[0, 1, 2, 3, 4, 5].map((i) => (
                                            <input
                                                key={i}
                                                id={`otp-${i}`}
                                                type="text"
                                                inputMode="numeric"
                                                maxLength={1}
                                                className={`w-11 h-14 sm:w-13 sm:h-16 rounded-xl bg-gray-50 border-2 text-center text-xl sm:text-2xl font-black outline-none transition-all duration-200 ${otpSuccess ? "border-green-500 bg-green-50 text-green-700" :
                                                    otpError ? "border-red-500 bg-red-50 text-red-700" :
                                                        otpInput[i] ? "border-gray-900 text-gray-900" : "border-gray-200 text-gray-900"
                                                    } focus:border-green-500 focus:ring-2 focus:ring-green-500/20`}
                                                value={otpInput[i]}
                                                onChange={(e) => handleOtpChange(i, e.target.value)}
                                                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                                            />
                                        ))}
                                    </div>

                                    {otpError && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-red-500 text-sm font-medium mb-4"
                                        >
                                            Wrong code. Please try again.
                                        </motion.p>
                                    )}

                                    {/* Hint for demo */}
                                    <p className="text-xs text-gray-300 font-mono">
                                        Demo code: {selectedOrder.otp}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )
                }

                {/* ─── 8. COMPLETED ─── */}
                {
                    state === "completed" && selectedOrder && (
                        <motion.div
                            key="completed"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-40 flex items-center justify-center px-6 bg-white/80 backdrop-blur-lg"
                        >
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2, type: "spring" }}
                                className="w-full max-w-sm text-center"
                            >
                                {/* Celebration */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                                    className="w-24 h-24 bg-green-100 rounded-full mx-auto flex items-center justify-center mb-6 ring-8 ring-green-50"
                                >
                                    <CheckCircle2 size={48} className="text-green-600" />
                                </motion.div>

                                <motion.h2
                                    initial={{ y: 10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-3xl font-black text-gray-900 mb-2"
                                >
                                    Delivery Complete! 🎉
                                </motion.h2>

                                <motion.div
                                    initial={{ y: 10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <p className="text-gray-500 mb-8">
                                        You earned <span className="font-black text-green-600 text-xl">{selectedOrder.deliveryFee} LYD</span>
                                    </p>

                                    {/* Delivery Summary */}
                                    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 mb-8 text-left">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-sm text-gray-500">Restaurant</span>
                                            <span className="text-sm font-bold text-gray-900">{selectedOrder.restaurantName}</span>
                                        </div>
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-sm text-gray-500">Customer</span>
                                            <span className="text-sm font-bold text-gray-900">{selectedOrder.customerName}</span>
                                        </div>
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-sm text-gray-500">Items</span>
                                            <span className="text-sm font-bold text-gray-900">{selectedOrder.items.length} items</span>
                                        </div>
                                        <div className="h-px bg-gray-200 my-3" />
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-bold text-gray-900">Your Earnings</span>
                                            <span className="text-lg font-black text-green-600">{selectedOrder.deliveryFee} LYD</span>
                                        </div>
                                    </div>

                                    <motion.button
                                        whileTap={{ scale: 0.97 }}
                                        onClick={() => {
                                            // Save Trip
                                            if (selectedOrder) {
                                                addTrip({
                                                    id: parseInt(selectedOrder.id) || Date.now(),
                                                    restaurant: selectedOrder.restaurantName,
                                                    time: new Date().toLocaleTimeString(),
                                                    amount: selectedOrder.deliveryFee,
                                                    distance: "2.4 km"
                                                });
                                            }
                                            // Remove from available orders
                                            setAvailableOrders(prev => prev.filter(o => o.id !== selectedOrder?.id));

                                            setSelectedOrder(null);
                                            setOtpInput(["", "", "", "", "", ""]);
                                            setOtpSuccess(false);
                                            setState("online");
                                        }}
                                        className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-colors shadow-lg"
                                    >
                                        Back to Orders
                                    </motion.button>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    )
                }
            </AnimatePresence>
        </div>
    );
}
