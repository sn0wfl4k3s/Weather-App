import { useState } from "react";
import useTemperatureInfo from "../hooks/useTemperatureInfo";

interface WeatherDetailsProps {
    temperature: number | null;
    precipitation: number | null;
    precipitationProbability: number | null;
    windSpeed: number | null;
    windDirection: number | null;
}

const getWindDirection = (degree: number | null): string => {
    if (degree === null) return "";
    const directions = ["Norte", "Nordeste", "Leste", "Sudeste", "Sul", "Sudoeste", "Oeste", "Noroeste"];
    const index = Math.round(degree / 45) % 8;
    return directions[index];
};

const WeatherDetails = ({ temperature, precipitation, precipitationProbability, windSpeed, windDirection }: WeatherDetailsProps) => {
    const [activeTab, setActiveTab] = useState("IQA");
    const temperatureInfo = useTemperatureInfo(temperature);

    const tabs = ["Temperatura", "Precipitação", "Vento", "IQA"];

    const renderContent = () => {
        switch (activeTab) {
            case "IQA":
                return (
                    <div className="animate-fade-in">
                        {/* AQI Detail Section */}
                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                            <div className="text-center md:text-left">
                                <div className="text-6xl font-light dark:text-white transition-colors">120</div>
                                <div className="text-gray-500 dark:text-gray-400 font-medium mt-1">Ruim</div>
                            </div>
                            <div className="flex-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl transition-colors">
                                O ar atingiu um alto nível de poluição e não é saudável para grupos sensíveis.
                                Reduza o tempo gasto ao ar livre se sentir sintomas como dificuldade para respirar ou irritação na garganta.
                            </div>
                        </div>

                        {/* Gradient Bar */}
                        <div className="relative w-full h-2 bg-linear-to-r from-green-400 via-yellow-500 to-purple-600 rounded-full mt-4">
                            <div className="absolute top-1/2 left-[30%] -translate-y-1/2 w-4 h-4 bg-white dark:bg-gray-800 border-2 border-orange-400 rounded-full shadow-md transition-colors"></div>
                            <div className="flex justify-between mt-4 text-[10px] text-gray-400 dark:text-gray-500 px-1 py-2 transition-colors">
                                <span>0</span>
                                <span>100</span>
                                <span>200</span>
                                <span>300</span>
                                <span>400+</span>
                            </div>
                        </div>
                    </div>
                );
            case "Temperatura":
                return (
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start animate-fade-in">
                        <div className="text-center md:text-left min-w-[120px]">
                            <div className="text-6xl font-light dark:text-white transition-colors">
                                {temperature !== null ? Math.round(temperature) : "--"}°
                            </div>
                            <div className="text-gray-500 dark:text-gray-400 font-medium mt-1">Atual</div>
                        </div>
                        <div className="flex-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl transition-colors">
                            {temperatureInfo}
                        </div>
                    </div>
                );
            case "Precipitação":
                return (
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start animate-fade-in">
                        <div className="text-center md:text-left min-w-[120px]">
                            <div className="text-6xl font-light dark:text-white transition-colors">
                                {precipitationProbability !== null ? precipitationProbability : "--"}%
                            </div>
                            <div className="text-gray-500 dark:text-gray-400 font-medium mt-1">Probabilidade</div>
                        </div>
                        <div className="flex-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl transition-colors">
                            {precipitationProbability !== null && precipitationProbability > 0 ? (
                                <>
                                    A probabilidade máxima de chuva para hoje é de {precipitationProbability}%.
                                    {precipitation !== null && precipitation > 0 ? (
                                        <p className="mt-2">Atualmente, está sendo registrada uma precipitação de {precipitation}mm.</p>
                                    ) : (
                                        <p className="mt-2">No momento não há registro de chuva significativa.</p>
                                    )}
                                </>
                            ) : (
                                "Não há previsão de chuva para hoje. O tempo deve permanecer seco."
                            )}
                        </div>
                    </div>
                );
            case "Vento":
                return (
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start animate-fade-in">
                        <div className="text-center md:text-left min-w-[120px]">
                            <div className="text-6xl font-light dark:text-white transition-colors">
                                {windSpeed !== null ? Math.round(windSpeed) : "--"}
                            </div>
                            <div className="text-gray-500 dark:text-gray-400 font-medium mt-1">km/h</div>
                        </div>
                        <div className="flex-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl transition-colors">
                            {windSpeed !== null ? (
                                <>
                                    O vento está soprando a {Math.round(windSpeed)} km/h vindo da direção {getWindDirection(windDirection)}.
                                    {windSpeed < 10 ? (
                                        <p className="mt-2">Brisa leve, quase imperceptível.</p>
                                    ) : windSpeed < 30 ? (
                                        <p className="mt-2">Vento moderado, ideal para atividades ao ar livre.</p>
                                    ) : (
                                        <p className="mt-2">Ventos fortes! Tenha cuidado ao manusear objetos leves ao ar livre.</p>
                                    )}
                                </>
                            ) : (
                                "Carregando informações sobre o vento..."
                            )}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col gap-8">
            {/* Tabs Section */}
            <div className="flex gap-8 border-b dark:border-gray-600 border-gray-200 text-sm md:text-base font-medium text-gray-400 overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`transition-colors pb-2 whitespace-nowrap ${activeTab === tab
                            ? "text-gray-800 dark:text-white border-b-[3px] border-orange-400"
                            : "hover:text-gray-600 dark:hover:text-gray-300"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content Section */}
            <div>{renderContent()}</div>
        </div>
    );
};

export default WeatherDetails;
