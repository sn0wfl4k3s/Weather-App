import WeatherDetails from "./components/WeatherDetails";
import WeatherDetailsSkeleton from "./components/WeatherDetailsSkeleton";
import Header from "./components/Header";
import HeaderSkeleton from "./components/HeaderSkeleton";
import Forecast from "./components/Forecast";
import ForecastSkeleton from "./components/ForecastSkeleton";
import useGeolocation from "./hooks/useGeolocation";
import useWeather from "./hooks/useWeather";
import useReverseGeolocation from "./hooks/useReverseGeolocation";
import useWeatherBackground from "./hooks/useWeatherBackground";
import useForecast from "./hooks/useForecast";
import useAirQuality from "./hooks/useAirQuality";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { isDark } = useTheme();
  const location = useGeolocation();
  const weather = useWeather(location.latitude, location.longitude);
  const reverseLocation = useReverseGeolocation(location.latitude, location.longitude);
  const forecastData = useForecast(location.latitude, location.longitude);
  const airQuality = useAirQuality(location.latitude, location.longitude);
  const backgroundImage = useWeatherBackground(weather.weatherCode);

  return (
    <div
      className={`flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat px-4 py-2 transition-all duration-500 ${isDark ? 'bg-gray-950' : 'bg-[#87CEEB]'}`}
      style={{ backgroundImage: `url('/img/fundos/${backgroundImage}.jpg')` }}>

      <div className="bg-white/95 dark:bg-gray-900/95 dark:text-gray-100 backdrop-blur-sm w-full max-w-4xl min-h-[600px] rounded-[2.5rem] shadow-2xl px-6 pt-6 md:px-9 md:pt-9 pb-2 md:pb-5 flex flex-col gap-8 relative transition-colors duration-300">

        {weather.loading ? (
          <HeaderSkeleton />
        ) : (
          <Header
            location={location}
            weather={weather}
            reverseLocation={reverseLocation}
          />
        )}

        {weather.loading || airQuality.loading ? <WeatherDetailsSkeleton /> : (
          <WeatherDetails
            temperature={weather.temperature}
            precipitation={weather.precipitation}
            precipitationProbability={weather.precipitationProbability}
            windSpeed={weather.windSpeed}
            windDirection={weather.windDirection}
            aqi={airQuality.aqi}
            aqiDescription={airQuality.description}
            aqiLongDescription={airQuality.longDescription}
            aqiRecommendations={airQuality.recommendations}
          />
        )}

        {/* Forecast Section */}
        {weather.loading || forecastData.loading ? (
          <ForecastSkeleton />
        ) : (
          <Forecast forecast={forecastData.forecast} />
        )}

        {/* Footer */}
        <div className="flex justify-between items-center text-[10px] text-gray-400 mt-1">
          <span>Dados de <a href="#" className="hover:underline">accuweather.com</a></span>
          <button className="hover:underline">Compartilhar Feedback</button>
        </div>

      </div>
    </div>
  )
}

export default App
