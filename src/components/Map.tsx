"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

// Dynamically import the inner map logic, disabling SSR
const MapInner = dynamic(() => import("./MapInner"), {
    ssr: false,
    loading: () => <SkeletonMap />,
});

function SkeletonMap() {
    return (
        <div className="w-full h-full rounded-2xl bg-white/5 animate-pulse relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12 animate-shimmer" />
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sand-200/20 text-sm font-medium">Loading Map...</span>
            </div>
        </div>
    );
}

export default function Map(props: any) {
    return <MapInner {...props} />;
}
