import { MdSunny } from "react-icons/md";
import { WiRain, WiDaySunny, WiCloud, WiLightning, WiCloudy, WiSnow, WiFog } from "react-icons/wi";
import type { ReverseLocationState } from "../hooks/useReverseGeolocation";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
    location: {
        loading: boolean;
        error: string | null;
    };
    weather: {
        loading: boolean;
        temperature: number | null;
        humidity: number | null;
        precipitation: number | null;
        precipitationProbability: number | null;
        windSpeed: number | null;
        weatherCode: number | null;
    };
    reverseLocation: ReverseLocationState;
}

const Header = ({ location, weather, reverseLocation }: HeaderProps) => {
    const getWeatherIcon = (code: number | null) => {
        if (code === null) return <MdSunny className="text-yellow-500 text-7xl md:text-8xl" />;

        if (code === 0) return <WiDaySunny className="text-yellow-500 text-7xl md:text-8xl" />;
        if (code >= 1 && code <= 3) return <WiCloudy className="text-blue-400 text-7xl md:text-8xl" />;
        if (code >= 45 && code <= 48) return <WiFog className="text-gray-400 text-7xl md:text-8xl" />;
        if (code >= 51 && code <= 67) return <WiRain className="text-blue-500 text-7xl md:text-8xl" />;
        if (code >= 71 && code <= 77) return <WiSnow className="text-white text-7xl md:text-8xl" />;
        if (code >= 80 && code <= 82) return <WiRain className="text-blue-600 text-7xl md:text-8xl" />;
        if (code >= 95 && code <= 99) return <WiLightning className="text-yellow-600 text-7xl md:text-8xl" />;

        return <WiCloud className="text-gray-400 text-7xl md:text-8xl" />;
    };

    const placeParts = [reverseLocation.neighborhood, reverseLocation.city, reverseLocation.country].filter(Boolean) as string[];
    const placeLabel = placeParts.join(", ");
    const showPlaceLabel = placeLabel.length > 0;

    const locationLabel = location.loading
        ? "Localizando..."
        : location.error
            ? "Erro na localização"
            : reverseLocation.loading
                ? "Obtendo endereço..."
                : reverseLocation.error
                    ? "Erro ao obter endereço"
                    : showPlaceLabel
                        ? placeLabel
                        : "Sua Localização";

    const rawDiaDaSemana = new Date().toLocaleDateString('pt-BR', { weekday: 'long' });
    const diaDaSemana = rawDiaDaSemana.charAt(0).toUpperCase() + rawDiaDaSemana.slice(1).replace("-feira", "-Feira");
    const horaAtual = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

    return (
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-white transition-colors duration-300">
                    {locationLabel}
                    <span className="text-gray-400 dark:text-gray-500 font-normal ml-4 text-lg">
                        {diaDaSemana},&nbsp;{horaAtual}
                    </span>
                </h1>
                {reverseLocation.error && (
                    <p className="text-xs text-red-500 mt-1">{reverseLocation.error}</p>
                )}
                <div className="flex items-center mt-6 gap-4">
                    {weather.loading ? (
                        <div className="animate-pulse bg-gray-200 h-20 w-20 rounded-full"></div>
                    ) : (
                        getWeatherIcon(weather.weatherCode)
                    )}
                    <div className="flex items-start">
                        <span className="text-7xl md:text-8xl font-light tracking-tighter">
                            {weather.loading ? "--" : Math.round(weather.temperature ?? 0)}
                        </span>
                        <div className="flex flex-col mt-4 ml-1">
                            <span className="text-2xl font-medium">°C</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-right flex flex-col items-end gap-2">
                <ThemeToggle />
                <div className="text-sm md:text-base text-gray-500 dark:text-gray-400 space-y-1 transition-colors duration-300">
                    <p>Umidade: {weather.loading ? "--" : weather.humidity}%</p>
                    <p>Precipitação: {weather.loading ? "--" : weather.precipitationProbability}%</p>
                    <p>Vento: {weather.loading ? "--" : weather.windSpeed} km/h</p>
                </div>
            </div>
        </div>
    );
};

export default Header;
