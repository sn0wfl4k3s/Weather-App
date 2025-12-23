import { useState, useEffect } from "react";
import axios from "axios";

interface WeatherData {
    temperature: number | null;
    humidity: number | null;
    precipitation: number | null;
    precipitationProbability: number | null;
    windSpeed: number | null;
    windDirection: number | null;
    weatherCode: number | null;
    loading: boolean;
    error: string | null;
}

const useWeather = (latitude: number | null, longitude: number | null) => {
    const [weather, setWeather] = useState<WeatherData>({
        temperature: null,
        humidity: null,
        precipitation: null,
        precipitationProbability: null,
        windSpeed: null,
        windDirection: null,
        weatherCode: null,
        loading: false,
        error: null,
    });

    useEffect(() => {
        if (latitude === null || longitude === null) return;

        const fetchWeather = async () => {
            setWeather((prev) => ({ ...prev, loading: true, error: null }));
            try {
                const response = await axios.get(
                    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_direction_10m&daily=precipitation_probability_max&timezone=auto&forecast_days=1`
                );
                const data = response.data;
                setWeather({
                    temperature: data.current.temperature_2m,
                    humidity: data.current.relative_humidity_2m,
                    precipitation: data.current.precipitation,
                    precipitationProbability: data.current.precipitation_probability ?? data.daily.precipitation_probability_max[0],
                    windSpeed: data.current.wind_speed_10m,
                    windDirection: data.current.wind_direction_10m,
                    weatherCode: data.current.weather_code,
                    loading: false,
                    error: null,
                });
            } catch (err) {
                setWeather((prev) => ({
                    ...prev,
                    loading: false,
                    error: axios.isAxiosError(err) ? err.message : "Ocorreu um erro",
                }));
            }
        };

        fetchWeather();
    }, [latitude, longitude]);

    return weather;
};

export default useWeather;
