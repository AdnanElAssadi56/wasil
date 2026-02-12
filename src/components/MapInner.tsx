"use client";

import { useMap, MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { drivers } from "@/data/drivers";
import { restaurants } from "@/data/restaurants";

// Fix Leaflet icons
const iconUrl = (url: string) => L.icon({
    iconUrl: url,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    shadowSize: [41, 41]
});

const icons = {
    driver: iconUrl("https://cdn-icons-png.flaticon.com/512/3097/3097180.png"), // Car
    restaurant: iconUrl("https://cdn-icons-png.flaticon.com/512/4287/4287725.png"), // Store
    customer: iconUrl("https://cdn-icons-png.flaticon.com/512/9131/9131546.png"), // Person
    pickup: iconUrl("https://cdn-icons-png.flaticon.com/512/854/854878.png"), // Map Pin Green
    dropoff: iconUrl("https://cdn-icons-png.flaticon.com/512/854/854904.png"), // Map Pin Red
};

interface MapInnerProps {
    center: [number, number];
    zoom: number;
    showDrivers?: boolean;
    showRestaurants?: boolean;
    activeOrder?: {
        restaurantId: string;
        deliveryLat: number;
        deliveryLng: number;
        driverId: string;
    };
    trackingStep?: number; // 1=Incoming, 2=Pickup, 3=AtRest, 4=Dropoff, 5=Done
    elapsedSeconds?: number;
    showHeatmap?: boolean;
}

// 1. CONTAINER COMPONENT (Renders the Context)
export default function MapInner(props: MapInnerProps) {
    return (
        <MapContainer
            center={props.center}
            zoom={props.zoom}
            className="w-full h-full z-0"
            zoomControl={false}
        >
            <MapContent {...props} />
        </MapContainer>
    );
}

// 2. CONTENT COMPONENT (Uses the Context)
function MapContent({ center, zoom, showDrivers, showRestaurants, activeOrder, trackingStep = 0, elapsedSeconds = 0, showHeatmap = false }: MapInnerProps) {
    const map = useMap();

    // Move map when center/zoom changes AND Fit Bounds for active orders
    useEffect(() => {
        if (activeOrder && trackingStep >= 1 && trackingStep <= 4) {
            const rest = restaurants.find(r => r.id === activeOrder.restaurantId);
            const driver = drivers.find(d => d.id === activeOrder.driverId) || drivers[0];

            if (rest && driver) {
                const p1: [number, number] = [driver.lat, driver.lng];
                const p2: [number, number] = [rest.lat, rest.lng];
                const p3: [number, number] = [activeOrder.deliveryLat, activeOrder.deliveryLng];

                const bounds = L.latLngBounds([p1]);
                if (trackingStep <= 2) { // Pickup Phase
                    bounds.extend(p2);
                } else { // Dropoff Phase
                    bounds.extend(p2);
                    bounds.extend(p3);
                }

                map.fitBounds(bounds, { padding: [50, 50], maxZoom: 16, animate: true, duration: 1.5 });
            }
        } else {
            map.flyTo(center, zoom, { duration: 1.5 });
        }
    }, [center, zoom, map, activeOrder, trackingStep]);

    // Calculate Route & Driver Position (Static)
    // We do simple straight lines for the "Route" visual.
    let routePositions: [number, number][] = [];
    let driverPos: [number, number] | null = null;
    let targetPos: [number, number] | null = null;

    if (activeOrder) {
        const rest = restaurants.find(r => r.id === activeOrder.restaurantId);
        const driver = drivers.find(d => d.id === activeOrder.driverId) || drivers[0];
        const custPos: [number, number] = [activeOrder.deliveryLat, activeOrder.deliveryLng];
        const restPos: [number, number] = rest ? [rest.lat, rest.lng] : [driver.lat, driver.lng];

        // START INTERPOLATION
        const DEMO_DURATION = 40; // Seconds to complete a leg
        const progress = Math.min(elapsedSeconds / DEMO_DURATION, 1);

        // STEP HANDLING
        if (trackingStep === 1) { // Incoming
            driverPos = [driver.lat, driver.lng];
            targetPos = restPos;
            routePositions = [driverPos, restPos];
        } else if (trackingStep === 2) { // Going to Pickup
            // Interpolate Driver Position
            const lat = driver.lat + (restPos[0] - driver.lat) * progress;
            const lng = driver.lng + (restPos[1] - driver.lng) * progress;
            driverPos = [lat, lng];
            targetPos = restPos;
            routePositions = [[driver.lat, driver.lng], restPos];
        } else if (trackingStep === 3) { // At Restaurant
            driverPos = restPos;
            targetPos = custPos;
            routePositions = [restPos, custPos];
        } else if (trackingStep === 4) { // Going to Dropoff
            // Interpolate Driver Position
            const lat = restPos[0] + (custPos[0] - restPos[0]) * progress;
            const lng = restPos[1] + (custPos[1] - restPos[1]) * progress;
            driverPos = [lat, lng];
            targetPos = custPos;
            routePositions = [restPos, custPos];
        } else if (trackingStep >= 5) { // Arrived
            driverPos = custPos;
            targetPos = null;
        }
    }

    return (
        <>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />

            {/* Simulated Driver Marker (for Active Order) */}
            {activeOrder && driverPos && (
                <Marker position={driverPos} icon={icons.driver}>
                    <Popup>You</Popup>
                </Marker>
            )}

            {/* HEATMAP ZONES */}
            {showHeatmap && (
                <>
                    {/* Tripoli Central - High Demand */}
                    <Circle center={[32.8800, 13.1800]} radius={800} pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.3, weight: 0 }} />
                    {/* Hay Al-Andalus - Med Demand */}
                    <Circle center={[32.8900, 13.1700]} radius={600} pathOptions={{ color: 'orange', fillColor: 'orange', fillOpacity: 0.3, weight: 0 }} />
                    {/* Ben Ashour - Med Demand */}
                    <Circle center={[32.8950, 13.1900]} radius={500} pathOptions={{ color: 'orange', fillColor: 'orange', fillOpacity: 0.3, weight: 0 }} />
                    {/* Souk Al-Juma - Low Demand */}
                    <Circle center={[32.9000, 13.2000]} radius={600} pathOptions={{ color: 'yellow', fillColor: 'yellow', fillOpacity: 0.2, weight: 0 }} />
                </>
            )}

            {/* Target Marker */}
            {activeOrder && targetPos && (
                <Marker position={targetPos} icon={trackingStep && trackingStep <= 3 ? icons.restaurant : icons.customer}>
                    <Popup>{trackingStep && trackingStep <= 3 ? "Pickup" : "Dropoff"}</Popup>
                </Marker>
            )}

            {/* Route Line */}
            {activeOrder && routePositions.length > 0 && (
                <>
                    <Polyline positions={routePositions} color="#2563eb" weight={5} opacity={0.6} />
                    <Polyline positions={routePositions} color="#60a5fa" weight={3} opacity={1} dashArray="10, 10" />
                </>
            )}


            {/* Ambient Elements (Background) */}
            {showRestaurants && restaurants.map(r => (
                <Marker key={r.id} position={[r.lat, r.lng]} icon={icons.restaurant} opacity={0.6}>
                    <Popup>{r.name}</Popup>
                </Marker>
            ))}

            {showDrivers && !activeOrder && drivers.map(d => (
                <Marker key={d.id} position={[d.lat, d.lng]} icon={icons.driver} opacity={0.7}>
                    <Popup>{d.name}</Popup>
                </Marker>
            ))}

            {/* Pulse Effect for Target */}
            {activeOrder && targetPos && (
                <Circle center={targetPos} radius={100} pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.1 }} />
            )}
        </>
    );
}
