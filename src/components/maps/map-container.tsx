"use client";

import dynamic from "next/dynamic";

const LeafletMap = dynamic(
  () => import("./leaflet-map").then((mod) => mod.LeafletMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-full min-h-[400px] items-center justify-center rounded-lg bg-muted"
        role="status"
        aria-label="Loading map"
      >
        <span className="text-sm text-muted-foreground">Loading map…</span>
      </div>
    ),
  }
);

type MapContainerProps = {
  className?: string;
  center?: [number, number];
  zoom?: number;
};

export function MapContainer({
  className,
  center,
  zoom,
}: MapContainerProps) {
  return (
    <div className={className}>
      <LeafletMap center={center} zoom={zoom} />
    </div>
  );
}
