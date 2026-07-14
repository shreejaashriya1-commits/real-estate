"use client";

import { MapContainer as LeafletMapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

type LeafletMapProps = {
  center?: [number, number];
  zoom?: number;
};

const defaultCenter: [number, number] = [
  Number(process.env.NEXT_PUBLIC_MAP_DEFAULT_LAT) || 40.7128,
  Number(process.env.NEXT_PUBLIC_MAP_DEFAULT_LNG) || -74.006,
];

const defaultZoom = Number(process.env.NEXT_PUBLIC_MAP_DEFAULT_ZOOM) || 12;

export function LeafletMap({
  center = defaultCenter,
  zoom = defaultZoom,
}: LeafletMapProps) {
  return (
    <LeafletMapContainer
      center={center}
      zoom={zoom}
      className="h-full min-h-[400px] w-full rounded-lg"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
    </LeafletMapContainer>
  );
}
