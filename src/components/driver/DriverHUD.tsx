"use client";

import { motion, useAnimation, PanInfo } from "framer-motion";
import {
    Navigation,
    MapPin,
    Store,
    Package,
    CheckCircle2,
    Clock,
    ChevronRight,
    ArrowRight
} from "lucide-react";
import { useEffect, useState } from "react";
import { Order } from "@/data/orders";

interface DriverHUDProps {
    state: string;
    order: Order | null;
    onAction: () => void;
    elapsedSeconds: number;
}

export default function DriverHUD({ state, order, onAction, elapsedSeconds }: DriverHUDProps) {
    const [sliderReset, setSliderReset] = useState(0);

    // Get current configuration based on state
    const getConfig = () => {
        if (!order) return null;

        switch (state) {
            case "navigating_pickup":
                return {
                    title: "Head to Restaurant",
                    subtitle: order.restaurantName,
                    icon: Store,
                    color: "bg-amber-500",
                    actionLabel: "I've Arrived",
                    progress: 30
                };
            case "at_restaurant":
                return {
                    title: "Pick Up Order",
                    subtitle: `${order.items.length} Items`,
                    icon: Package,
                    color: "bg-green-500",
                    actionLabel: "Confirm Pickup",
                    progress: 50
                };
            case "navigating_dropoff":
                return {
                    title: "Head to Customer",
                    subtitle: order.customerName,
                    icon: Navigation,
                    color: "bg-blue-500",
                    actionLabel: "Arrive at Dropoff",
                    progress: 70
                };
            case "confirm_delivery":
                return {
                    title: "Complete Delivery",
                    subtitle: "Enter OTP Code",
                    icon: CheckCircle2,
                    color: "bg-green-600",
                    actionLabel: "Verify & Finish",
                    progress: 90
                };
            default:
                return null;
        }
    };

    const config = getConfig();
    if (!config) return null;

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 z-50">
            {/* Top: Live Activity Card */}
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-gray-900/90 backdrop-blur-md rounded-3xl p-5 text-white shadow-2xl pointer-events-auto mt-12 mx-2 border border-white/10"
            >
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${config.color} shadow-lg shadow-${config.color}/40`}>
                            <config.icon size={20} className="text-white" />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg leading-tight">{config.title}</h2>
                            <p className="text-gray-400 text-sm">{config.subtitle}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-mono font-bold tracking-tighter">
                            {Math.floor(elapsedSeconds / 60)}:{(elapsedSeconds % 60).toString().padStart(2, '0')}
                        </div>
                        <div className="flex items-center justify-end gap-1 text-xs text-green-400 font-bold uppercase tracking-wider">
                            <Clock size={10} /> Active
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${config.progress}%` }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        className={`h-full ${config.color}`}
                    />
                </div>
            </motion.div>

            {/* Bottom: Slide to Action */}
            <div className="pointer-events-auto mb-6 mx-2">
                <SlideButton
                    label={config.actionLabel}
                    onComplete={onAction}
                    color={config.color}
                    key={state} //Reset on state change
                />
            </div>
        </div>
    );
}

// ─── SLIDE BUTTON COMPONENT ───
function SlideButton({ label, onComplete, color }: { label: string, onComplete: () => void, color: string }) {
    const [dragX, setDragX] = useState(0);
    const [completed, setCompleted] = useState(false);
    const controls = useAnimation();

    // Threshold to trigger action (approx 70% of typical width)
    const THRESHOLD = 200;

    const handleDrag = (_: any, info: PanInfo) => {
        setDragX(info.offset.x);
    };

    const handleDragEnd = async (_: any, info: PanInfo) => {
        if (info.offset.x > THRESHOLD) {
            setCompleted(true);
            controls.start({ x: THRESHOLD }); // Snap to end
            onComplete();
        } else {
            controls.start({ x: 0 }); // Snap back
            setDragX(0);
        }
    };

    return (
        <div className="relative h-16 bg-white rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden flex items-center">
            {/* Background Text */}
            <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${dragX > 50 ? 'opacity-0' : 'opacity-100'}`}>
                <span className="font-bold text-gray-400 tracking-wide text-sm flex items-center gap-2">
                    Slide to <span className="text-gray-900">{label}</span> <ChevronRight size={14} className="animate-pulse" />
                </span>
            </div>

            {/* Success Fill */}
            <motion.div
                className={`absolute left-0 top-0 bottom-0 ${color} opacity-20`}
                style={{ width: dragX + 64 }} // 64 is button width
            />

            {/* Draggable Knob */}
            <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: THRESHOLD }}
                dragElastic={0.1}
                dragMomentum={false}
                onDrag={handleDrag}
                onDragEnd={handleDragEnd}
                animate={controls}
                className={`absolute left-1 w-14 h-14 rounded-full ${color} flex items-center justify-center shadow-lg cursor-grab active:cursor-grabbing z-10`}
            >
                {completed ? (
                    <CheckCircle2 size={24} className="text-white" />
                ) : (
                    <ArrowRight size={24} className="text-white" />
                )}
            </motion.div>
        </div>
    );
}
