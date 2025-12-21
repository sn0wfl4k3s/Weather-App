import { useState, useEffect } from "react";

interface LocationData {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  loading: boolean;
}

const useGeolocation = () => {
  const [location, setLocation] = useState<LocationData>(() => {
    const isSupported = typeof navigator !== "undefined" && "geolocation" in navigator;
    return {
      latitude: null,
      longitude: null,
      error: isSupported ? null : "A geolocalização não é suportada pelo seu navegador",
      loading: isSupported,
    };
  });

  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      console.log("Geolocation position:", position);
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        error: null,
        loading: false,
      });
    };

    const handleError = (error: GeolocationPositionError) => {
      setLocation((prev) => ({
        ...prev,
        error: error.message,
        loading: false,
      }));
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  return location;
};

export default useGeolocation;
