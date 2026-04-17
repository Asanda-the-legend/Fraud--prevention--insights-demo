"use client";

import { GoogleMap } from "@react-google-maps/api";

export default function CustomerMap() {
  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "400px" }}
      center={{ lat: -26.2041, lng: 28.0473 }} // Johannesburg
      zoom={12}
    />
  );
}
