import { useMemo } from 'react';

export const useTemperatureInfo = (temperature: number | null) => {
    const info = useMemo(() => {
        if (temperature === null) return "Loading temperature data...";

        if (temperature < 0) {
            return "Freezing cold! Be careful of ice and dress in layers.";
        } else if (temperature < 10) {
            return "It's quite cold. A heavy coat and scarf are recommended.";
        } else if (temperature < 20) {
            return "Cool weather. A jacket or sweater would be comfortable.";
        } else if (temperature < 30) {
            return "Warm and pleasant. Great weather for outdoor activities.";
        } else {
            return "It's hot outside! Stay hydrated and seek shade.";
        }
    }, [temperature]);

    return info;
};

export default useTemperatureInfo;
