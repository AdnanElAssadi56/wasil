"use client";

import Navbar from "@/components/Navbar";
import { drivers } from "@/data/drivers";
import { activeOrders, orderHistory } from "@/data/orders";
import { restaurants } from "@/data/restaurants";
import {
    calculateAdminStats,
    calculateWeeklyRevenue,
    calculateHourlyVolume,
    calculateZoneStats
} from "@/utils/adminUtils";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
    BarChart3,
    Users,
    Store,
    Truck,
    TrendingUp,
    CreditCard,
    Clock,
    DollarSign,
    Activity,
    MapPin,
    CheckCircle2,
    AlertCircle,
    Bike,
    Car,
    Star,
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.05, duration: 0.4 },
    }),
};

type AdminTab = "overview" | "drivers" | "orders" | "zones";

export default function AdminPage() {
    const [tab, setTab] = useState<AdminTab>("overview");

    // Memoize stats calculations
    const stats = useMemo(() => calculateAdminStats([...activeOrders, ...orderHistory], drivers, restaurants), []);
    const revenueData = useMemo(() => calculateWeeklyRevenue([...activeOrders, ...orderHistory]), []);
    const hourlyOrders = useMemo(() => calculateHourlyVolume([...activeOrders, ...orderHistory]), []);
    const zoneStats = useMemo(() => calculateZoneStats([...activeOrders, ...orderHistory]), []);

    const maxRevenue = Math.max(...revenueData.map((d) => d.revenue), 1000) * 1.25;
    const maxHourlyOrders = Math.max(...hourlyOrders.map((h) => h.orders), 10);

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-20 pb-12 px-4 sm:px-6 w-full overflow-x-hidden">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-sand-100 flex items-center gap-2">
                                <BarChart3 size={24} className="text-amber-400" />
                                Admin Dashboard
                            </h1>
                            <p className="text-sm text-sand-200/40 mt-1">Tripoli Zone • Live Overview</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-xs text-green-400">System Online</span>
                            <span className="text-xs text-sand-200/20 ml-2">Last updated: Just now</span>
                        </div>
                    </div>

                    {/* Tab Switcher */}
                    <div className="flex gap-1 p-1 rounded-xl bg-white/5 mb-8 max-w-lg overflow-x-auto">
                        {(["overview", "drivers", "orders", "zones"] as AdminTab[]).map((t) => (
                            <button
                                key={t}
                                onClick={() => setTab(t)}
                                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${tab === t ? "bg-amber-500/15 text-amber-400" : "text-sand-200/50 hover:text-sand-200"
                                    }`}
                            >
                                {t.charAt(0).toUpperCase() + t.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* OVERVIEW TAB */}
                    {tab === "overview" && (
                        <motion.div initial="hidden" animate="visible">
                            {/* KPI Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                                {[
                                    { icon: Truck, label: "Today's Orders", value: stats.todayOrders.toString(), change: "+12%", color: "#fbbf24" },
                                    { icon: DollarSign, label: "Today Revenue", value: `${stats.todayRevenue} LYD`, change: "+8%", color: "#22c55e" },
                                    { icon: Users, label: "Active Drivers", value: `${stats.activeDrivers}/${stats.totalDrivers}`, change: "", color: "#60a5fa" },
                                    { icon: Store, label: "Restaurants", value: `${stats.activeRestaurants}/${stats.totalRestaurants}`, change: "", color: "#a855f7" },
                                    { icon: Clock, label: "Avg Delivery", value: `${stats.avgDeliveryTime} min`, change: "-3 min", color: "#f59e0b" },
                                    { icon: CheckCircle2, label: "Completion", value: `${stats.completionRate}%`, change: "+0.5%", color: "#34d399" },
                                ].map((kpi, i) => (
                                    <motion.div key={i} className="glass-card p-4" variants={fadeUp} custom={i}>
                                        <kpi.icon size={18} style={{ color: kpi.color }} className="mb-2" />
                                        <p className="text-xl font-bold text-sand-100">{kpi.value}</p>
                                        <p className="text-xs text-sand-200/40 mt-0.5">{kpi.label}</p>
                                        {kpi.change && <p className="text-xs text-green-400 mt-1">{kpi.change}</p>}
                                    </motion.div>
                                ))}
                            </div>

                            {/* Charts Row */}
                            <div className="grid lg:grid-cols-2 gap-6 mb-8">
                                {/* Revenue Chart */}
                                <motion.div className="glass-card p-6" variants={fadeUp} custom={6}>
                                    <h3 className="text-sm font-bold text-sand-100 uppercase tracking-wider mb-6">Weekly Revenue</h3>
                                    <div className="space-y-3">
                                        {revenueData.map((day, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <span className="w-8 text-xs text-sand-200/40">{day.day}</span>
                                                <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div
                                                        className="h-full rounded-full"
                                                        style={{ background: "linear-gradient(to right, #f59e0b, #fbbf24)" }}
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${(day.revenue / maxRevenue) * 100}%` }}
                                                        transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                                                    />
                                                </div>
                                                <div className="text-right min-w-[80px]">
                                                    <span className="block text-xs font-bold text-sand-100">{day.revenue} LYD</span>
                                                    <span className="block text-[10px] text-sand-200/30">{day.orders} orders</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Hourly Orders - SVG Area Chart */}
                                <motion.div className="glass-card p-6" variants={fadeUp} custom={7}>
                                    <h3 className="text-sm font-bold text-sand-100 uppercase tracking-wider mb-6">Hourly Order Volume</h3>

                                    <div className="h-48 relative w-full">
                                        {/* Grid Lines */}
                                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                            {[100, 75, 50, 25, 0].map((p, i) => (
                                                <div key={i} className="w-full border-t border-white/5 h-0 flex items-center">
                                                    <span className="text-[9px] text-sand-200/20 -mt-4 pl-1">
                                                        {Math.round(maxHourlyOrders * (p / 100))}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* SVG Chart */}
                                        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                                            <defs>
                                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
                                                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>

                                            {(() => {
                                                const points = hourlyOrders.map((h, i) => {
                                                    const x = (i / (hourlyOrders.length - 1)) * 100;
                                                    const y = 100 - (h.orders / maxHourlyOrders) * 100;
                                                    return `${x},${y}`;
                                                }).join(' ');

                                                const areaPath = `M 0,100 ${points.split(' ').map(p => `L ${p}`).join(' ')} L 100,100 Z`;
                                                const linePath = `M ${points.split(' ').map((p, i) => i === 0 ? p : `L ${p}`).join(' ')}`;

                                                return (
                                                    <>
                                                        <motion.path
                                                            d={areaPath}
                                                            fill="url(#chartGradient)"
                                                            initial={{ opacity: 0, pathLength: 0 }}
                                                            animate={{ opacity: 1, pathLength: 1 }}
                                                            transition={{ duration: 1, ease: "easeOut" }}
                                                        />
                                                        <motion.path
                                                            d={linePath}
                                                            fill="none"
                                                            stroke="#f59e0b"
                                                            strokeWidth="0.5" // Scale-relative width
                                                            vectorEffect="non-scaling-stroke" // Keep line thin regardless of stretch
                                                            initial={{ pathLength: 0 }}
                                                            animate={{ pathLength: 1 }}
                                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                                        />
                                                    </>
                                                );
                                            })()}
                                        </svg>

                                        {/* X-Axis Labels */}
                                        <div className="absolute top-full left-0 right-0 flex justify-between mt-2 px-1">
                                            {hourlyOrders.map((h, i) => (
                                                i % 3 === 0 ? (
                                                    <span key={i} className="text-[10px] text-sand-200/30">
                                                        {h.hour}
                                                    </span>
                                                ) : null
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-8 flex items-center gap-4 text-xs text-sand-200/30">
                                        <span className="flex items-center gap-1"><Activity size={12} className="text-amber-400" />Real-time data visualization</span>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Credits & Live Orders */}
                            <div className="grid lg:grid-cols-2 gap-6">
                                {/* Credit Stats */}
                                <motion.div className="glass-card p-6" variants={fadeUp} custom={8}>
                                    <h3 className="text-sm font-bold text-sand-100 uppercase tracking-wider mb-6">Credit System Health</h3>
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="p-4 rounded-xl bg-white/5">
                                            <CreditCard size={18} className="text-amber-400 mb-2" />
                                            <p className="text-2xl font-bold text-sand-100">{stats.creditsSold.toLocaleString()}</p>
                                            <p className="text-xs text-sand-200/40">Credits Sold (This Month)</p>
                                        </div>
                                        <div className="p-4 rounded-xl bg-white/5">
                                            <TrendingUp size={18} className="text-green-400 mb-2" />
                                            <p className="text-2xl font-bold text-sand-100">{stats.creditsConsumed.toLocaleString()}</p>
                                            <p className="text-xs text-sand-200/40">Credits Consumed</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                className="h-full rounded-full"
                                                style={{ background: "linear-gradient(to right, #f59e0b, #fbbf24)" }}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(stats.creditsConsumed / stats.creditsSold) * 100}%` }}
                                                transition={{ delay: 0.8, duration: 0.8 }}
                                            />
                                        </div>
                                        <span className="text-sm font-bold text-amber-400">
                                            {((stats.creditsConsumed / stats.creditsSold) * 100).toFixed(0)}%
                                        </span>
                                    </div>
                                    <p className="text-xs text-sand-200/30 mt-2">Consumption rate — target: &gt;80%</p>
                                </motion.div>

                                {/* Live Orders */}
                                <motion.div className="glass-card p-6" variants={fadeUp} custom={9}>
                                    <h3 className="text-sm font-bold text-sand-100 uppercase tracking-wider mb-4">Live Orders</h3>
                                    <div className="space-y-3 max-h-64 overflow-y-auto">
                                        {activeOrders
                                            .filter((o) => o.status !== "COMPLETED")
                                            .map((order) => (
                                                <div key={order.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                                                    <span className={`status-badge status-${order.status.toLowerCase()}`}>
                                                        {order.status.replace("_", " ")}
                                                    </span>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-sand-100 truncate">{order.restaurantName}</p>
                                                        <p className="text-xs text-sand-200/30">{order.customerName}</p>
                                                    </div>
                                                    <span className="text-xs text-amber-400 font-bold">{order.total} LYD</span>
                                                </div>
                                            ))}
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}

                    {/* DRIVERS TAB */}
                    {tab === "drivers" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="glass-card overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-white/5">
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Driver</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Vehicle</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Status</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Credits</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Rating</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Today</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Earnings</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {drivers.map((d) => (
                                                <tr key={d.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                                                    <td className="p-4">
                                                        <p className="text-sm font-semibold text-sand-100">{d.name}</p>
                                                        <p className="text-xs text-sand-200/30">{d.phone}</p>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="flex items-center gap-1 text-sm text-sand-200/60">
                                                            {d.vehicleType === "motorcycle" ? <Bike size={14} /> : <Car size={14} />}
                                                            {d.vehicleType}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`status-badge ${d.isOnline ? "status-completed" : "status-cancelled"}`}>
                                                            {d.isOnline ? "Online" : "Offline"}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`text-sm font-bold ${d.creditBalance <= 3 ? "text-red-400" : "text-amber-400"}`}>
                                                            {d.creditBalance}
                                                            {d.creditBalance <= 3 && <AlertCircle size={12} className="inline ml-1" />}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="flex items-center gap-1 text-sm text-sand-200/60">
                                                            <Star size={12} className="text-amber-400" fill="currentColor" />
                                                            {d.rating}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="text-sm text-sand-200/60">{d.todayDeliveries} orders</span>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="text-sm font-bold text-green-400">{d.todayEarnings} LYD</span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ORDERS TAB */}
                    {tab === "orders" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="glass-card overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-white/5">
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Order ID</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Customer</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Restaurant</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Driver</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Status</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Total</th>
                                                <th className="text-left text-xs text-sand-200/40 uppercase tracking-wider p-4">Time</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {[...activeOrders, ...orderHistory].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((order) => (
                                                <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                                                    <td className="p-4 text-sm font-mono text-amber-400/80">{order.id}</td>
                                                    <td className="p-4">
                                                        <p className="text-sm text-sand-100">{order.customerName}</p>
                                                        <p className="text-xs text-sand-200/30 flex items-center gap-1"><MapPin size={10} />{order.deliveryAddress}</p>
                                                    </td>
                                                    <td className="p-4 text-sm text-sand-200/60">{order.restaurantName}</td>
                                                    <td className="p-4 text-sm text-sand-200/60">{order.driverName || "—"}</td>
                                                    <td className="p-4">
                                                        <span className={`status-badge status-${order.status.toLowerCase()}`}>
                                                            {order.status.replace("_", " ")}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-sm font-bold text-sand-100">{order.total} LYD</td>
                                                    <td className="p-4 text-xs text-sand-200/30">
                                                        {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ZONES TAB */}
                    {tab === "zones" && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                                {zoneStats.map((zone, i) => (
                                    <motion.div
                                        key={i}
                                        className="glass-card glass-card-hover p-6"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.08 }}
                                    >
                                        <div className="flex items-center gap-2 mb-4">
                                            <MapPin size={16} className="text-amber-400" />
                                            <h3 className="font-bold text-sand-100">{zone.zone}</h3>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div>
                                                <p className="text-lg font-bold text-amber-400">{zone.orders}</p>
                                                <p className="text-xs text-sand-200/30">Orders</p>
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-sand-100">{zone.drivers}</p>
                                                <p className="text-xs text-sand-200/30">Drivers</p>
                                            </div>
                                            <div>
                                                <p className="text-lg font-bold text-green-400">{zone.revenue}</p>
                                                <p className="text-xs text-sand-200/30">LYD</p>
                                            </div>
                                        </div>
                                        {/* Demand bar */}
                                        <div className="mt-4">
                                            <div className="flex justify-between text-xs text-sand-200/30 mb-1">
                                                <span>Demand</span>
                                                <span>{((zone.orders / 20) * 100).toFixed(0)}%</span>
                                            </div>
                                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    className="h-full rounded-full"
                                                    style={{ background: zone.orders > 5 ? "var(--gradient-warm)" : "rgba(245, 158, 11, 0.4)" }}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(zone.orders / 20) * 100}%` }}
                                                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Monthly Revenue Summary */}
                            <div className="glass-card p-6">
                                <h3 className="text-sm font-bold text-sand-100 uppercase tracking-wider mb-4">Platform Summary</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                                    <div>
                                        <p className="text-3xl font-bold text-amber-400">{stats.totalOrders.toLocaleString()}</p>
                                        <p className="text-xs text-sand-200/40 mt-1">Total Orders (All Time)</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-green-400">{stats.monthlyRevenue.toLocaleString()}</p>
                                        <p className="text-xs text-sand-200/40 mt-1">Monthly Revenue (LYD)</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-sand-100">{stats.avgDeliveryTime}</p>
                                        <p className="text-xs text-sand-200/40 mt-1">Avg Delivery Time (min)</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-sand-100">{stats.completionRate}%</p>
                                        <p className="text-xs text-sand-200/40 mt-1">Completion Rate</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </main>
        </>
    );
}
