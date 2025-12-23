import { WiRain, WiDaySunny, WiCloud, WiSnow, WiThunderstorm, WiFog, WiDayCloudy, WiRaindrop } from "react-icons/wi";
import type { ForecastDay } from "../hooks/useForecast";

interface ForecastProps {
    forecast: ForecastDay[];
}

const getWeatherIcon = (weatherCode: number): React.ReactNode => {
    // WMO Weather interpretation codes
    // 0: Clear sky
    if (weatherCode === 0) {
        return <WiDaySunny className="text-yellow-500" />;
    }
    // 1, 2, 3: Mainly clear, partly cloudy, overcast
    if (weatherCode >= 1 && weatherCode <= 2) {
        return <WiDayCloudy className="text-yellow-400" />;
    }
    if (weatherCode === 3) {
        return <WiCloud className="text-gray-400" />;
    }
    // 45, 48: Fog
    if (weatherCode === 45 || weatherCode === 48) {
        return <WiFog className="text-gray-400" />;
    }
    // 51, 53, 55: Drizzle
    if (weatherCode >= 51 && weatherCode <= 55) {
        return <WiRain className="text-blue-300" />;
    }
    // 56, 57: Freezing drizzle
    if (weatherCode === 56 || weatherCode === 57) {
        return <WiRain className="text-blue-200" />;
    }
    // 61, 63, 65: Rain
    if (weatherCode >= 61 && weatherCode <= 65) {
        return <WiRain className="text-blue-500" />;
    }
    // 66, 67: Freezing rain
    if (weatherCode === 66 || weatherCode === 67) {
        return <WiRain className="text-blue-400" />;
    }
    // 71, 73, 75, 77: Snow
    if (weatherCode >= 71 && weatherCode <= 77) {
        return <WiSnow className="text-blue-200" />;
    }
    // 80, 81, 82: Rain showers
    if (weatherCode >= 80 && weatherCode <= 82) {
        return <WiRain className="text-blue-600" />;
    }
    // 85, 86: Snow showers
    if (weatherCode === 85 || weatherCode === 86) {
        return <WiSnow className="text-blue-300" />;
    }
    // 95, 96, 99: Thunderstorm
    if (weatherCode >= 95 && weatherCode <= 99) {
        return <WiThunderstorm className="text-purple-500" />;
    }
    // Default: sunny
    return <WiDaySunny className="text-yellow-500" />;
};

const Forecast = ({ forecast }: ForecastProps) => {
    return (
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3 mt-2">
            {forecast.map((item, i) => (
                <div key={i} className="flex flex-col items-center p-4 rounded-2xl border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 transition-all cursor-pointer">
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-3">
                        {item.dayName} {item.dayNumber}
                    </span>
                    <div className="text-3xl mb-3">{getWeatherIcon(item.weatherCode)}</div>
                    <span className="text-xs font-bold text-gray-800 dark:text-gray-100">
                        {item.temperatureMax}° {item.temperatureMin}°
                    </span>
                    <div className="flex items-center gap-1 mt-1">
                        <WiRaindrop className="text-blue-300 text-sm" />
                        <span className="text-[10px] text-blue-300 dark:text-blue-200 font-medium">
                            {item.precipitationProbability}%
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Forecast;
