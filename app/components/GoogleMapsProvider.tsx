"use client";

import { ReactNode } from "react";
import { LoadScript } from "@react-google-maps/api";

interface GoogleMapsProviderProps {
  children: ReactNode; // ✅ Explicit type for children
}

export default function GoogleMapsProvider({ children }: GoogleMapsProviderProps) {
  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string}
      libraries={["places", "geometry"]}
    >
      {children}
    </LoadScript>
  );
}
