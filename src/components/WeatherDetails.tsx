import { useState } from "react";
import useTemperatureInfo from "../hooks/useTemperatureInfo";

interface WeatherDetailsProps {
    temperature: number | null;
}

const WeatherDetails = ({ temperature }: WeatherDetailsProps) => {
    const [activeTab, setActiveTab] = useState("AQI");
    const temperatureInfo = useTemperatureInfo(temperature);

    const tabs = ["Temperature", "Precipitation", "Wind", "AQI"];

    const renderContent = () => {
        switch (activeTab) {
            case "AQI":
                return (
                    <>
                        {/* AQI Detail Section */}
                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                            <div className="text-center md:text-left">
                                <div className="text-6xl font-light dark:text-white transition-colors">120</div>
                                <div className="text-gray-500 dark:text-gray-400 font-medium mt-1">Poor</div>
                            </div>
                            <div className="flex-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl transition-colors">
                                The air has reached a high level of pollution and is unhealthy for sensitive groups.
                                Reduce time spent outside if you are feeling symptoms such as difficulty breathing or throat irritation.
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
                    </>
                );
            case "Temperature":
                return (
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start animate-fade-in">
                        <div className="text-center md:text-left min-w-[120px]">
                            <div className="text-6xl font-light dark:text-white transition-colors">
                                {temperature !== null ? Math.round(temperature) : "--"}°
                            </div>
                            <div className="text-gray-500 dark:text-gray-400 font-medium mt-1">Current</div>
                        </div>
                        <div className="flex-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl transition-colors">
                            {temperatureInfo}
                        </div>
                    </div>
                );
            case "Precipitation":
                return (
                    <div className="py-4 text-gray-600 dark:text-gray-400 transition-colors">
                        <p>Precipitation details and charts would go here.</p>
                    </div>
                );
            case "Wind":
                return (
                    <div className="py-4 text-gray-600 dark:text-gray-400 transition-colors">
                        <p>Wind speed and direction details would go here.</p>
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
