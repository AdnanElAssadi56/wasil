import { useState, useEffect } from 'react';

export interface Trip {
    id: number;
    restaurant: string;
    time: string;
    amount: number;
    distance: string;
    date: string; // ISO date string for grouping
}

export function usePersistedDriverData(initialEarnings: number, initialDeliveries: number) {
    const [todayEarnings, setTodayEarnings] = useState(initialEarnings);
    const [todayDeliveries, setTodayDeliveries] = useState(initialDeliveries);
    const [tripHistory, setTripHistory] = useState<Trip[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const savedEarnings = localStorage.getItem('driver_earnings');
        const savedDeliveries = localStorage.getItem('driver_deliveries');
        const savedHistory = localStorage.getItem('driver_history');

        if (savedEarnings) setTodayEarnings(parseFloat(savedEarnings));
        if (savedDeliveries) setTodayDeliveries(parseInt(savedDeliveries));
        if (savedHistory) setTripHistory(JSON.parse(savedHistory));

        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever data changes
    useEffect(() => {
        if (!isLoaded) return;
        localStorage.setItem('driver_earnings', todayEarnings.toString());
        localStorage.setItem('driver_deliveries', todayDeliveries.toString());
        localStorage.setItem('driver_history', JSON.stringify(tripHistory));
    }, [todayEarnings, todayDeliveries, tripHistory, isLoaded]);

    const addTrip = (trip: Omit<Trip, 'date'>) => {
        const newTrip = { ...trip, date: new Date().toISOString() };
        setTodayEarnings(prev => prev + trip.amount);
        setTodayDeliveries(prev => prev + 1);
        setTripHistory(prev => [newTrip, ...prev]);
    };

    return {
        todayEarnings,
        todayDeliveries,
        tripHistory,
        addTrip,
        isLoaded
    };
}
