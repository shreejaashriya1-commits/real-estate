"use client";

import { useEffect } from "react";

export interface CompactProperty {
    id: string;
    slug: string;
    title: string;
    image: string;
    price: number;
    city: string;
    state: string;
}

export function RecentlyViewedTracker({ property }: { property: CompactProperty }) {
    useEffect(() => {
        try {
            const raw = localStorage.getItem("haven_recent");
            let arr: CompactProperty[] = raw ? JSON.parse(raw) : [];
            // Remove if exists
            arr = arr.filter(p => p.slug !== property.slug);
            // Add to front
            arr.unshift(property);
            // Trim to max 12
            if (arr.length > 12) arr.pop();
            localStorage.setItem("haven_recent", JSON.stringify(arr));
            window.dispatchEvent(new Event("haven-recent-update"));
        } catch(e) {}
    }, [property]);

    return null;
}
