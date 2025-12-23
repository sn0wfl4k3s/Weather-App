import { useState, useEffect } from "react";
import axios from "axios";

export interface ForecastDay {
    date: string;
    dayName: string;
    dayNumber: number;
    temperatureMax: number;
    temperatureMin: number;
    precipitationProbability: number;
    weatherCode: number;
}

interface ForecastData {
    forecast: ForecastDay[];
    loading: boolean;
    error: string | null;
}

const getDayName = (dateString: string): string => {
    const date = new Date(dateString + "T00:00:00");
    const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    return days[date.getDay()];
};

const getDayNumber = (dateString: string): number => {
    const date = new Date(dateString + "T00:00:00");
    return date.getDate();
};

const useForecast = (latitude: number | null, longitude: number | null) => {
    const [forecastData, setForecastData] = useState<ForecastData>({
        forecast: [],
        loading: false,
        error: null,
    });

    useEffect(() => {
        if (latitude === null || longitude === null) return;

        const fetchForecast = async () => {
            setForecastData((prev) => ({ ...prev, loading: true, error: null }));
            try {
                const response = await axios.get(
                    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&timezone=auto&forecast_days=7`
                );
                const data = response.data;

                const forecast: ForecastDay[] = data.daily.time.map((date: string, index: number) => ({
                    date,
                    dayName: index === 0 ? "Hoje" : getDayName(date),
                    dayNumber: getDayNumber(date),
                    temperatureMax: Math.round(data.daily.temperature_2m_max[index]),
                    temperatureMin: Math.round(data.daily.temperature_2m_min[index]),
                    precipitationProbability: data.daily.precipitation_probability_max[index],
                    weatherCode: data.daily.weather_code[index],
                }));

                setForecastData({
                    forecast,
                    loading: false,
                    error: null,
                });
            } catch (err) {
                setForecastData((prev) => ({
                    ...prev,
                    loading: false,
                    error: axios.isAxiosError(err) ? err.message : "Ocorreu um erro",
                }));
            }
        };

        fetchForecast();
    }, [latitude, longitude]);

    return forecastData;
};

export default useForecast;
