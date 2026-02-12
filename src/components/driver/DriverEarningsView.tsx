"use client";

import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Calendar, MapPin, Clock, CheckCircle2, Target, Banknote, Ticket } from "lucide-react";
import { useState, useMemo } from "react";
import { drivers } from "@/data/drivers";
import { Trip } from "@/hooks/usePersistedDriverData";

interface DriverEarningsViewProps {
    onClose: () => void;
    earnings: number;
    deliveries: number;
    history: Trip[];
}

export default function DriverEarningsView({ onClose, earnings, deliveries, history }: DriverEarningsViewProps) {
    const driver = drivers[0];
    const [selectedDay, setSelectedDay] = useState<number | null>(new Date().getDay()); // Default to today

    // Process history into weekly data
    const weeklyData = useMemo(() => {
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const today = new Date().getDay();

        // Initialize last 7 days (or fixed week, here we do fixed week starting Sunday for simplicity or rolling)
        // Let's do a fixed week Sun-Sat for consistency with the UI labels
        const data = Array(7).fill(null).map((_, i) => ({
            day: days[i].charAt(0),
            fullDay: days[i],
            amount: 0,
            label: i === today ? `${days[i]} (Today)` : days[i],
            onlineHours: "0h 0m", // Mocked for now as we don't track hours
            tripsCount: 0,
            trips: [] as Trip[]
        }));

        history.forEach(trip => {
            const date = new Date(trip.date); // Ensure trip has a date field
            const dayIndex = date.getDay();

            // Only include current week's data? For simplicity, we just map all to day index
            // In a real app, we'd filter by week. Here we assume history is recent.
            data[dayIndex].amount += trip.amount;
            data[dayIndex].tripsCount += 1;
            data[dayIndex].trips.push(trip);
        });

        return data;
    }, [history]);

    const maxAmount = Math.max(...weeklyData.map(d => d.amount), 10); // Min 10 to avoid div by zero/flat
    const currentDayData = selectedDay !== null ? weeklyData[selectedDay] : null;

    return (
        <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute inset-0 z-50 bg-gray-50 flex flex-col"
        >
            {/* Header */}
            <div className="bg-white px-6 py-4 flex items-center gap-4 shadow-sm z-10">
                <button
                    onClick={onClose}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                >
                    <ArrowLeft size={20} />
                </button>
                <h2 className="text-xl font-black text-gray-900">Driver Finance</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide pb-24">

                {/* Cash Collected Card */}
                <div className="bg-gray-900 rounded-[24px] p-6 text-white shadow-lg mb-6 flex items-center justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-500/20 rounded-full blur-xl -ml-5 -mb-5" />

                    <div className="relative z-10">
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                            <Banknote size={14} className="text-green-400" /> Total Earnings
                        </p>
                        <h3 className="text-3xl font-black">{earnings.toFixed(2)} <span className="text-lg text-gray-500 font-bold">LYD</span></h3>
                        <p className="text-gray-400 text-xs mt-2 flex items-center gap-1">
                            <Ticket size={12} className="text-blue-400" />
                            Total Deliveries: <span className="text-white font-bold">{deliveries}</span>
                        </p>
                    </div>
                </div>

                {/* Weekly Chart */}
                <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 mb-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <p className="text-gray-500 font-medium text-sm">Weekly Trend</p>
                            <h3 className="text-3xl font-black text-gray-900">{earnings.toFixed(2)} <span className="text-lg text-gray-400">LYD</span></h3>
                        </div>
                        <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <TrendingUp size={12} /> +15%
                        </div>
                    </div>

                    <div className="h-48 w-full flex items-end justify-between gap-2">
                        {weeklyData.map((data, index) => {
                            const isSelected = selectedDay === index;
                            const heightPercentage = Math.max((data.amount / maxAmount) * 100, 5); // Min 5% height

                            return (
                                <div
                                    key={index}
                                    className="flex-1 h-full flex flex-col items-center gap-2 group cursor-pointer"
                                    onClick={() => setSelectedDay(index)}
                                >
                                    <div className="w-full relative flex-1 flex items-end bg-gray-50/50 rounded-t-lg overflow-hidden">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${heightPercentage}%` }}
                                            transition={{ delay: index * 0.05, type: "spring", stiffness: 200, damping: 20 }}
                                            className={`w-full rounded-t-lg transition-colors duration-300 ${isSelected ? "bg-green-600 shadow-lg shadow-green-600/30" : "bg-gray-300 group-hover:bg-green-300"
                                                }`}
                                        />
                                    </div>
                                    <span className={`text-xs font-bold transition-colors ${isSelected ? "text-green-600" : "text-gray-400"
                                        }`}>{data.day}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Daily Details */}
                {currentDayData && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={selectedDay}
                        transition={{ duration: 0.2 }}
                        className="mb-8"
                    >
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                            <Calendar size={20} className="text-gray-900" />
                            {currentDayData.label} Summary
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                                <p className="text-xs text-gray-500 font-bold uppercase mb-1">Earned</p>
                                <p className="text-xl font-black text-gray-900">{currentDayData.amount.toFixed(2)} LYD</p>
                            </div>
                            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                                <p className="text-xs text-blue-500 font-bold uppercase mb-1">Trips</p>
                                <p className="text-xl font-black text-blue-600">{currentDayData.tripsCount}</p>
                            </div>
                        </div>

                        {/* Trip List */}
                        <div className="space-y-3">
                            {currentDayData.trips && currentDayData.trips.length > 0 ? (
                                currentDayData.trips.map((trip) => (
                                    <div key={trip.id} className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-green-600">
                                                <CheckCircle2 size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 text-sm">{trip.restaurant}</p>
                                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                                    <span className="flex items-center gap-0.5"><Clock size={10} /> {trip.time}</span>
                                                    <span>•</span>
                                                    <span className="flex items-center gap-0.5"><MapPin size={10} /> {trip.distance}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-900">{trip.amount.toFixed(2)} <span className="text-[10px] text-gray-500">LYD</span></p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-gray-400 text-sm bg-white rounded-2xl border border-gray-100 border-dashed">
                                    No trips recorded for this day
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
