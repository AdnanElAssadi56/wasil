import { Restaurant } from "@/data/restaurants";
import { ChevronLeft, Star, Clock, MapPin, Search, Heart, Share2 } from "lucide-react";
import { ImageWithFallback } from "../../shared/ImageWithFallback";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface RestaurantHeroProps {
    restaurant: Restaurant;
    onBack: () => void;
}

export function RestaurantHero({ restaurant, onBack }: RestaurantHeroProps) {
    const { scrollY } = useScroll();

    // Parallax effect for the background image
    const y = useTransform(scrollY, [0, 500], [0, 200]);

    // Fade out the main content
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

    // Show sticky header
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 350);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Sticky Navigation Bar */}
            <AnimatePresence>
                {isSticky && (
                    <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="fixed top-0 left-0 right-0 h-16 bg-white z-50 flex items-center justify-between px-4 shadow-sm border-b border-gray-100"
                    >
                        <button
                            onClick={onBack}
                            className="w-10 h-10 -ml-2 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        <h1 className="font-bold text-lg text-gray-900 truncate flex-1 text-center px-4">
                            {restaurant.name}
                        </h1>

                        <div className="flex items-center gap-2">
                            <button className="w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                                <Search size={20} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Back Button (Absolute) - only visible when not sticky */}
            <motion.button
                style={{ opacity }}
                onClick={onBack}
                className="fixed top-6 left-6 z-40 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-900 shadow-lg hover:scale-105 transition-transform hover:bg-white"
            >
                <ChevronLeft size={24} />
            </motion.button>

            {/* Action Buttons (Absolute) */}
            <motion.div
                style={{ opacity }}
                className="fixed top-6 right-6 z-40 flex gap-3"
            >
                <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-900 shadow-lg hover:scale-105 transition-transform hover:bg-white">
                    <Search size={20} />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-gray-900 shadow-lg hover:scale-105 transition-transform hover:bg-white">
                    <Share2 size={20} />
                </button>
            </motion.div>

            {/* Hero Section */}
            <div className="relative h-[450px] overflow-hidden">
                {/* Parallax Background */}
                <motion.div
                    style={{ y }}
                    className="absolute inset-0 w-full h-full"
                >
                    <ImageWithFallback
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                        fallbackType="restaurant"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
                </motion.div>

                {/* Content */}
                <motion.div
                    style={{ opacity, scale }}
                    className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white max-w-7xl mx-auto"
                >
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight drop-shadow-sm">
                            {restaurant.name}
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap items-center gap-3 text-sm font-bold opacity-95"
                    >
                        <span className="bg-amber-400 text-black px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                            <Star size={14} className="fill-black" />
                            {restaurant.rating}
                        </span>
                        <span className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                            <Clock size={16} />
                            {restaurant.avgPrepTime || 20} min
                        </span>
                        <span className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                            <MapPin size={16} />
                            {restaurant.distance || 1.5} km
                        </span>
                        <span className="flex items-center gap-1.5 bg-green-500/90 text-white px-3 py-1.5 rounded-full backdrop-blur-md shadow-sm">
                            Free Delivery
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </>
    );
}
