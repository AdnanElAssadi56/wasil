import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronRight, Percent, Truck, Gift, Copy } from "lucide-react";
import { useToast } from "@/components/ui/toast";

const promos = [
    {
        id: 1,
        title: "50% OFF First Order",
        subtitle: "Welcome to Wasil Eats",
        code: "WASIL50",
        description: "Get half off your first delicious meal. Max savings 20 LYD.",
        color: "bg-gradient-to-r from-orange-500 to-red-600",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop",
        icon: Percent,
        filter: "Deals"
    },
    {
        id: 2,
        title: "Free Delivery Weekend",
        subtitle: "On all orders > 50 LYD",
        code: "FREEDEL",
        description: "Order from any restaurant and enjoy zero delivery fees.",
        color: "bg-gradient-to-r from-blue-500 to-indigo-600",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
        icon: Truck,
        filter: "Free Delivery"
    },
    {
        id: 3,
        title: "Family Feast Deal",
        subtitle: "Feed the whole family",
        code: "FAMILY20",
        description: "Save 20% on all family-sized meal buckets.",
        color: "bg-gradient-to-r from-green-500 to-emerald-700",
        image: "https://images.unsplash.com/photo-1594179047519-f347310d3322?q=80&w=1000&auto=format&fit=crop",
        icon: Gift,
        filter: "Burgers"
    },
];

interface PromoCarouselProps {
    onPromoClick?: (filter: string) => void;
}

export default function PromoCarousel({ onPromoClick }: PromoCarouselProps) {
    const [current, setCurrent] = useState(0);
    const { toast } = useToast();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % promos.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const handlePromoClick = async () => {
        const code = promos[current].code;

        // Try rigorous copy
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(code);
                toast({
                    title: "Coupon Code Copied! ✂️",
                    description: `Code '${code}' is ready. Paste it in your cart!`
                }, "success");
            } else {
                throw new Error("Clipboard API unavailable");
            }
        } catch (err) {
            // Fallback for older browsers / non-secure context
            try {
                const textArea = document.createElement("textarea");
                textArea.value = code;
                textArea.style.position = "fixed"; // Avoid scrolling
                textArea.style.opacity = "0";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                const successful = document.execCommand('copy');
                document.body.removeChild(textArea);

                if (successful) {
                    toast({
                        title: "Coupon Code Copied! ✂️",
                        description: `Code '${code}' is ready. Paste it in your cart!`
                    }, "success");
                } else {
                    throw new Error("Fallback failed");
                }
            } catch (fallbackErr) {
                console.error("All copy methods failed", fallbackErr);
                toast({
                    title: "Manual Copy Required",
                    description: `Please manually copy code: ${code}`
                }, "error");
            }
        }
    };

    return (
        <div className="w-full relative rounded-3xl overflow-hidden shadow-xl h-[220px] md:h-[280px]">
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                >
                    {/* Background Image */}
                    <img
                        src={promos[current].image}
                        alt={promos[current].title}
                        className="w-full h-full object-cover"
                        loading="eager" // Preload hero image
                    />
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 opacity-90 mix-blend-multiply ${promos[current].color}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end md:justify-center items-start text-white">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 mb-3 flex items-center gap-2"
                        >
                            <span className="font-bold text-xs uppercase tracking-widest">{promos[current].subtitle}</span>
                        </motion.div>

                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-3xl md:text-5xl font-black mb-2 leading-none max-w-lg"
                        >
                            {promos[current].title}
                        </motion.h2>

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-white/90 text-sm md:text-base max-w-md mb-6 font-medium"
                        >
                            {promos[current].description}
                        </motion.p>

                        <div className="flex gap-3">
                            <motion.button
                                onClick={handlePromoClick}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white text-gray-900 px-6 py-3 rounded-full font-black text-sm flex items-center gap-2 hover:bg-gray-100 transition-colors shadow-lg cursor-pointer"
                            >
                                <Copy size={16} />
                                Copy {promos[current].code}
                            </motion.button>

                            {/*  Optional: Keep "Use Now" if we want it to go to store? No, user said stop. */}
                        </div>
                    </div>

                    {/* Indicators */}
                    <div className="absolute bottom-4 right-6 flex gap-2">
                        {promos.map((_, idx) => (
                            <div
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${current === idx ? "w-8 bg-white" : "w-1.5 bg-white/40 hover:bg-white/60"
                                    }`}
                            />
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
