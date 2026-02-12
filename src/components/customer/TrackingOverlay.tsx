import Map from "@/components/Map";
import { Phone, X } from "lucide-react";
import { motion } from "framer-motion";
import { drivers } from "@/data/drivers";

interface TrackingOverlayProps {
    onClose: () => void;
    trackingStep: number;
    onStepChange: (step: number) => void;
}

export function TrackingOverlay({ onClose, trackingStep, onStepChange }: TrackingOverlayProps) {
    // Mock active driver for demo
    const driver = drivers.find(d => d.id === "d1") || drivers[0];

    // Manual demo controls
    const nextStep = () => {
        if (trackingStep < 5) {
            // Note: In a real app, this would be driven by backend events.
            // Here we don't have a setter passed from parent for 'trackingStep' in the current props interface.
            // BUT, the parent `CustomerPage` controls the state. 
            // We need to modify `TrackingOverlayProps` to accept `setTrackingStep`.
            // For now, I will assume the parent will be updated to pass a localized set function or we lift state up.
            // Actually, I should update the props to include `onStepChange`.
        }
    };

    // Hardcoded demo coordinates to look good
    const demoCenter: [number, number] = [32.8900, 13.1900];
    const demoCustomer: [number, number] = [32.8930, 13.1970]; // Matches logic in MapInner for animation target

    return (
        <motion.div
            key="tracking"
            className="fixed inset-0 z-[60] bg-gray-900"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
        >
            <Map
                center={demoCenter}
                activeOrder={{ restaurantId: "r1", deliveryLat: demoCustomer[0], deliveryLng: demoCustomer[1], driverId: trackingStep >= 1 ? driver.id : undefined }}
                showDrivers={trackingStep >= 1}
                trackingStep={trackingStep}
                zoom={14}
            />

            {/* Overlay Controls */}
            <button
                onClick={onClose}
                className="absolute top-4 left-4 z-[400] bg-white text-black p-2 rounded-full shadow-lg hover:bg-gray-100"
            >
                <X size={20} />
            </button>

            {/* PITCH CONTROLS - Hidden in production, handy for demo */}
            <div className="absolute top-4 right-4 z-[400] flex gap-2">
                <div className="bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-mono border border-white/20 flex items-center gap-2">
                    <span>Pitch Mode</span>
                    <div className="h-3 w-px bg-white/20 mx-1" />
                    <button
                        onClick={() => onStepChange(Math.max(0, trackingStep - 1))}
                        className="hover:text-green-400 disabled:opacity-50"
                        disabled={trackingStep === 0}
                    >
                        Prev
                    </button>
                    <button
                        onClick={() => onStepChange(Math.min(5, trackingStep + 1))}
                        className="hover:text-green-400 disabled:opacity-50"
                        disabled={trackingStep === 5}
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Bottom Sheet for Tracking Status */}
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 pb-12 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] border-t border-gray-100">
                {/* Steps Visualizer */}
                <div className="flex justify-between mb-6 px-2 relative">
                    {/* Line Background */}
                    <div className="absolute top-1/2 left-4 right-4 h-1 bg-gray-100 -translate-y-1/2 -z-10" />

                    {/* Active Line Progress */}
                    <div
                        className="absolute top-1/2 left-4 h-1 bg-green-500 -translate-y-1/2 -z-10 transition-all duration-1000"
                        style={{ width: `calc(${Math.min(((trackingStep) / 4) * 100, 100)}% - 2rem)` }}
                    />

                    {[0, 1, 2, 3, 4].map((step) => (
                        <div
                            key={step}
                            className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${step <= trackingStep
                                ? "bg-green-500 border-green-500 text-white shadow-lg scale-110"
                                : "bg-white border-gray-200 text-gray-300"
                                }`}
                        >
                            <div className={`w-2 h-2 rounded-full ${step <= trackingStep ? "bg-white" : "bg-current"}`} />
                        </div>
                    ))}
                </div>

                {/* Status Text - Centered */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-black text-gray-900 mb-1 animate-in fade-in slide-in-from-bottom-2">
                        {trackingStep === 0 && "Looking for Captain..."}
                        {trackingStep === 1 && "Captain Assigned"}
                        {trackingStep === 2 && "Heading to Restaurant"}
                        {trackingStep === 3 && "Order Picked Up"}
                        {trackingStep === 4 && "Arrived!"}
                        {trackingStep > 4 && "Delivered"}
                    </h2>
                    <p className="text-gray-500 font-medium">
                        {trackingStep === 0 && "Matching you with the nearest driver"}
                        {trackingStep === 1 && `${driver.name} is on the way`}
                        {trackingStep === 2 && "Estimated pickup in 5 mins"}
                        {trackingStep === 3 && "Heading to your location"}
                        {trackingStep >= 4 && "Enjoy your meal!"}
                    </p>
                </div>

                {trackingStep >= 1 && (
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="w-12 h-12 bg-white rounded-full overflow-hidden shadow-sm border border-gray-200">
                            <img src={driver.image} className="w-full h-full object-cover" alt={driver.name} />
                        </div>
                        <div>
                            <p className="font-bold text-gray-900">{driver.name}</p>
                            <p className="text-xs text-gray-500 font-medium capitalize">{driver.vehicleType} • {driver.rating} ⭐</p>
                        </div>
                        <div className="ml-auto flex gap-2">
                            <button className="p-3 bg-green-100 rounded-full text-green-700 hover:bg-green-200 transition-colors">
                                <Phone size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
