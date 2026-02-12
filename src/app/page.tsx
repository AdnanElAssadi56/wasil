"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  CreditCard,
  MapPin,
  Shield,
  Zap,
  TrendingUp,
  Users,
  ArrowRight,
  Banknote,
  Store,
  Truck,
  BarChart3,
  ChevronRight,
  LayoutGrid
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Main Hero & Role Selection */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-12 bg-white">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-green-500/5 blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-green-500/10 blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center z-10 w-full">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-bold bg-green-50 text-green-700 border border-green-100 mb-6 shadow-sm">
              🇱🇾 Built for Libya's Cash Economy
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6 text-gray-900"
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
          >
            <span className="block">Experience Wasil</span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-extrabold text-green-600 mt-2 opacity-80">
              The Complete Delivery Ecosystem
            </span>
          </motion.h1>

          <motion.p
            className="max-w-2xl mx-auto text-lg text-gray-500 mb-16 leading-relaxed font-medium"
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
          >
            Select a role to explore the application from different perspectives.
          </motion.p>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
            initial="hidden" animate="visible" variants={fadeUp} custom={3}
          >
            {/* Customer Card */}
            <Link href="/customer" className="group bg-white p-8 rounded-[32px] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100 relative overflow-hidden text-left h-full flex flex-col">
              <div className="absolute top-0 right-0 w-40 h-40 bg-green-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10 flex-1">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <Users size={28} />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Customer</h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-6">
                  Browse restaurants, place orders, and pay with cash.
                </p>
              </div>
              <div className="relative z-10 mt-auto">
                <span className="inline-flex items-center gap-2 text-green-600 font-bold bg-green-50 px-4 py-2 rounded-full group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                  Launch App <ChevronRight size={16} />
                </span>
              </div>
            </Link>

            {/* Driver Card */}
            <Link href="/driver" className="group bg-white p-8 rounded-[32px] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100 relative overflow-hidden text-left h-full flex flex-col">
              <div className="absolute top-0 right-0 w-40 h-40 bg-orange-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10 flex-1">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  <Truck size={28} />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Driver</h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-6">
                  Accept jobs, navigate to locations, and track earnings.
                </p>
              </div>
              <div className="relative z-10 mt-auto">
                <span className="inline-flex items-center gap-2 text-orange-600 font-bold bg-orange-50 px-4 py-2 rounded-full group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                  Launch App <ChevronRight size={16} />
                </span>
              </div>
            </Link>

            {/* Restaurant Card */}
            <Link href="/restaurant" className="group bg-white p-8 rounded-[32px] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100 relative overflow-hidden text-left h-full flex flex-col">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10 flex-1">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Store size={28} />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Restaurant</h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-6">
                  Manage menu items, receive orders, and view reports.
                </p>
              </div>
              <div className="relative z-10 mt-auto">
                <span className="inline-flex items-center gap-2 text-blue-600 font-bold bg-blue-50 px-4 py-2 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  Launch Panel <ChevronRight size={16} />
                </span>
              </div>
            </Link>

            {/* Admin Card */}
            <Link href="/admin" className="group bg-white p-8 rounded-[32px] shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100 relative overflow-hidden text-left h-full flex flex-col">
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-50 rounded-bl-[100px] -mr-10 -mt-10 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10 flex-1">
                <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                  <BarChart3 size={28} />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Admin</h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-6">
                  System-wide oversight, user management, and analytics.
                </p>
              </div>
              <div className="relative z-10 mt-auto">
                <span className="inline-flex items-center gap-2 text-purple-600 font-bold bg-purple-50 px-4 py-2 rounded-full group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
                  View Dashboard <ChevronRight size={16} />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white font-bold">و</div>
            <span className="font-bold text-gray-900">Wasil Prototype</span>
          </div>
          <p className="text-sm text-gray-400">© 2024 Wasil Delivery Network</p>
        </div>
      </footer>
    </>
  );
}
