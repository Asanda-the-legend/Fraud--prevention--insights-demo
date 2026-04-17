import { useJsApiLoader } from "@react-google-maps/api";

export function useGoogleMaps() {
  return useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    version: "weekly",
    libraries: ["maps", "visualization"], // add more if needed
  });
}