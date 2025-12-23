import { useEffect, useState } from "react";
import axios from "axios";

export interface ReverseLocationState {
    city: string | null;
    neighborhood: string | null;
    country: string | null;
    loading: boolean;
    error: string | null;
}

const createInitialState = (): ReverseLocationState => ({
    city: null,
    neighborhood: null,
    country: null,
    loading: false,
    error: null,
});

const useReverseGeolocation = (latitude: number | null, longitude: number | null) => {
    const [reverseLocation, setReverseLocation] = useState<ReverseLocationState>(() => createInitialState());

    useEffect(() => {
        if (latitude === null || longitude === null) {
            setReverseLocation(createInitialState());
            return;
        }

        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;

        const fetchLocation = async () => {
            setReverseLocation((prev) => ({ ...prev, loading: true, error: null }));

            try {
                const config = {
                    params: {
                        lat: latitude,
                        lon: longitude,
                        format: "json",
                        addressdetails: 1,
                    },
                    headers: {
                        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
                        "User-Agent": "weather-app/1.0 (https://weather-app.local)",
                    },
                    ...(controller ? { signal: controller.signal } : {}),
                };

                const response = await axios.get("https://nominatim.openstreetmap.org/reverse", config);
                const address = response.data?.address ?? {};
                console.log(address);
                const city =
                    address.city || address.town || address.village || address.municipality || address.county || null;
                const neighborhood =
                    address.neighbourhood || address.suburb || address.hamlet || address.quarter || null;
                const country = 
                    address.country || null;

                setReverseLocation({
                    city,
                    neighborhood,
                    country,
                    loading: false,
                    error: null,
                });
            } catch (error) {
                if (axios.isAxiosError(error) && (error.code === "ERR_CANCELED" || error.message === "canceled")) {
                    return;
                }

                setReverseLocation((prev) => ({
                    ...prev,
                    loading: false,
                    error: axios.isAxiosError(error)
                        ? error.message
                        : "Erro ao identificar cidade e bairro",
                }));
            }
        };

        fetchLocation();

        return () => {
            controller?.abort();
        };
    }, [latitude, longitude]);

    return reverseLocation;
};

export default useReverseGeolocation;
