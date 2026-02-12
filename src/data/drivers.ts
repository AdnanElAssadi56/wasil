export interface Driver {
    id: string;
    name: string;
    phone: string;
    vehicleType: "motorcycle" | "car" | "bicycle";
    rating: number;
    performanceScore: number;
    creditBalance: number;
    totalDeliveries: number;
    todayDeliveries: number;
    todayEarnings: number;
    isOnline: boolean;
    lat: number;
    lng: number;
    image: string;
}

export const drivers: Driver[] = [
    {
        id: "d1",
        name: "Khalid Benali",
        phone: "+218-91-1234567",
        vehicleType: "motorcycle",
        rating: 4.9,
        performanceScore: 4.85,
        creditBalance: 14,
        totalDeliveries: 1240,
        todayDeliveries: 8,
        todayEarnings: 42,
        isOnline: true,
        lat: 32.8785,
        lng: 13.1790,
        image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d2",
        name: "Omar Trabelsi",
        phone: "+218-92-2345678",
        vehicleType: "car",
        rating: 4.7,
        performanceScore: 4.60,
        creditBalance: 7,
        totalDeliveries: 890,
        todayDeliveries: 5,
        todayEarnings: 28,
        isOnline: true,
        lat: 32.8840,
        lng: 13.1880,
        image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d3",
        name: "Ali Musbah",
        phone: "+218-94-3456789",
        vehicleType: "motorcycle",
        rating: 4.5,
        performanceScore: 4.30,
        creditBalance: 3,
        totalDeliveries: 430,
        todayDeliveries: 3,
        todayEarnings: 15,
        isOnline: true,
        lat: 32.8670,
        lng: 13.1250,
        image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d4",
        name: "Hassan Zlitni",
        phone: "+218-91-4567890",
        vehicleType: "car",
        rating: 4.8,
        performanceScore: 4.75,
        creditBalance: 20,
        totalDeliveries: 2100,
        todayDeliveries: 10,
        todayEarnings: 55,
        isOnline: true,
        lat: 32.8905,
        lng: 13.1650,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d5",
        name: "Mustafa Sawani",
        phone: "+218-92-5678901",
        vehicleType: "motorcycle",
        rating: 4.3,
        performanceScore: 4.10,
        creditBalance: 0,
        totalDeliveries: 210,
        todayDeliveries: 0,
        todayEarnings: 0,
        isOnline: false,
        lat: 32.8520,
        lng: 13.1500,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d6",
        name: "Ibrahim Khalil",
        phone: "+218-91-6789012",
        vehicleType: "bicycle",
        rating: 4.9,
        performanceScore: 4.90,
        creditBalance: 5,
        totalDeliveries: 150,
        todayDeliveries: 12,
        todayEarnings: 36,
        isOnline: true,
        lat: 32.8720,
        lng: 13.1750,
        image: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d7",
        name: "Yousef Al-Maghribi",
        phone: "+218-92-7890123",
        vehicleType: "car",
        rating: 4.6,
        performanceScore: 4.50,
        creditBalance: 25,
        totalDeliveries: 1500,
        todayDeliveries: 7,
        todayEarnings: 45,
        isOnline: true,
        lat: 32.8880,
        lng: 13.1950,
        image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d8",
        name: "Bilal Al-Sharif",
        phone: "+218-91-8901234",
        vehicleType: "motorcycle",
        rating: 4.4,
        performanceScore: 4.35,
        creditBalance: 8,
        totalDeliveries: 620,
        todayDeliveries: 4,
        todayEarnings: 22,
        isOnline: true,
        lat: 32.8635,
        lng: 13.1680,
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: "d9",
        name: "Nabil Darrat",
        phone: "+218-92-9012345",
        vehicleType: "car",
        rating: 4.7,
        performanceScore: 4.65,
        creditBalance: 16,
        totalDeliveries: 980,
        todayDeliveries: 6,
        todayEarnings: 38,
        isOnline: true,
        lat: 32.8820,
        lng: 13.1720,
        image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=400&auto=format&fit=crop"
    }
];

export interface AdminStats {
    totalOrders: number;
    todayOrders: number;
    activeDrivers: number;
    totalDrivers: number;
    activeRestaurants: number;
    totalRestaurants: number;
    todayRevenue: number;
    monthlyRevenue: number;
    creditsSold: number;
    creditsConsumed: number;
    avgDeliveryTime: number;
    completionRate: number;
}

export const adminStats: AdminStats = {
    totalOrders: 24580,
    todayOrders: 187,
    activeDrivers: 44,
    totalDrivers: 70,
    activeRestaurants: 34,
    totalRestaurants: 47,
    todayRevenue: 935,
    monthlyRevenue: 28450,
    creditsSold: 1250,
    creditsConsumed: 1180,
    avgDeliveryTime: 32,
    completionRate: 94.2,
};

export const revenueData = [
    { day: "Mon", revenue: 720, orders: 145 },
    { day: "Tue", revenue: 680, orders: 132 },
    { day: "Wed", revenue: 890, orders: 178 },
    { day: "Thu", revenue: 1050, orders: 210 },
    { day: "Fri", revenue: 1320, orders: 264 },
    { day: "Sat", revenue: 1180, orders: 236 },
    { day: "Sun", revenue: 935, orders: 187 },
];

export const hourlyOrders = [
    { hour: "8AM", orders: 5 },
    { hour: "9AM", orders: 8 },
    { hour: "10AM", orders: 12 },
    { hour: "11AM", orders: 22 },
    { hour: "12PM", orders: 38 },
    { hour: "1PM", orders: 45 },
    { hour: "2PM", orders: 30 },
    { hour: "3PM", orders: 18 },
    { hour: "4PM", orders: 15 },
    { hour: "5PM", orders: 20 },
    { hour: "6PM", orders: 35 },
    { hour: "7PM", orders: 48 },
    { hour: "8PM", orders: 52 },
    { hour: "9PM", orders: 42 },
    { hour: "10PM", orders: 28 },
    { hour: "11PM", orders: 12 },
];

export const zoneStats = [
    { zone: "Tripoli Central", orders: 68, drivers: 12, revenue: 340 },
    { zone: "Hay Al-Andalus", orders: 42, drivers: 8, revenue: 210 },
    { zone: "Ben Ashour", orders: 35, drivers: 7, revenue: 175 },
    { zone: "Souk Al-Juma", orders: 22, drivers: 6, revenue: 110 },
    { zone: "Abu Salim", orders: 12, drivers: 5, revenue: 60 },
    { zone: "Tajura", orders: 8, drivers: 4, revenue: 40 },
];
