import { MapPin } from "lucide-react";
import DeliveryToggle from "@/components/DeliveryToggle";

export function HomeHeader() {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Good Morning, Adnan 👋</h1>
                <div className="flex items-center gap-2 text-gray-500 text-sm mt-1 cursor-pointer hover:text-green-600 transition-colors group">
                    <div className="p-1.5 bg-green-50 rounded-full text-green-600 group-hover:bg-green-100 transition-colors">
                        <MapPin size={14} />
                    </div>
                    <span className="font-medium">Home • 123 Tripoli St, Libya</span>
                </div>
            </div>
            <div className="hidden md:block">
                <DeliveryToggle />
            </div>
        </div>
    );
}
