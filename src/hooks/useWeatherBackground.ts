import { useMemo } from 'react';

const useWeatherBackground = (weatherCode: number | null) => {
    const fundosDeClima = ['ensolarado', 'aberto', 'nublado', 'tempestade'];

    const backgroundImage = useMemo(() => {
        if (weatherCode === null) return fundosDeClima[2]; // Default: nublado

        // WMO Weather interpretation codes (WW)
        if (weatherCode === 0) return fundosDeClima[0]; // ensolarado (Clear sky)
        if (weatherCode >= 1 && weatherCode <= 2) return fundosDeClima[1]; // aberto (Mainly clear, partly cloudy)
        if (weatherCode === 3 || (weatherCode >= 45 && weatherCode <= 48)) return fundosDeClima[2]; // nublado (Overcast, fog)
        if (weatherCode >= 51) return fundosDeClima[3]; // tempestade (Rain, snow, thunderstorm)

        return fundosDeClima[2];
    }, [weatherCode]);

    return backgroundImage;
};

export default useWeatherBackground;
