import { useState, useEffect } from "react";
import axios from "axios";

interface AirQualityData {
    aqi: number | null;
    description: string | null;
    longDescription: string | null;
    recommendations: string[];
    loading: boolean;
    error: string | null;
}

const getAQIDescription = (aqi: number | null): string => {
    if (aqi === null) return "";
    if (aqi <= 50) return "Bom";
    if (aqi <= 100) return "Moderado";
    if (aqi <= 150) return "Insalubre para grupos sensíveis";
    if (aqi <= 200) return "Insalubre";
    if (aqi <= 300) return "Muito insalubre";
    return "Perigoso";
};

const getAQILongDescription = (aqi: number | null): string => {
    if (aqi === null) return "";
    if (aqi <= 50) return "A qualidade do ar é considerada satisfatória e a poluição do ar apresenta pouco ou nenhum risco.";
    if (aqi <= 100) return "A qualidade do ar é aceitável; no entanto, para alguns poluentes, pode haver uma preocupação moderada de saúde para um número muito pequeno de pessoas que são excepcionalmente sensíveis à poluição do ar.";
    if (aqi <= 150) return "Membros de grupos sensíveis podem sofrer efeitos na saúde. O público em geral provavelmente não será afetado.";
    if (aqi <= 200) return "Todos podem começar a sentir efeitos na saúde; membros de grupos sensíveis podem sofrer efeitos de saúde mais graves.";
    if (aqi <= 300) return "Alertas de saúde de condições de emergência. Toda a população tem maior probabilidade de ser afetada.";
    return "Alerta de saúde: todos podem sofrer efeitos de saúde mais graves.";
};

const getAQIRecommendations = (aqi: number | null): string[] => {
    if (aqi === null) return [];
    if (aqi <= 50) return ["Ótimo para atividades ao ar livre.", "Pode ventilar ambientes normalmente."];
    if (aqi <= 100) return ["Grupos sensíveis devem considerar reduzir esforço prolongado.", "Qualidade aceitável para a maioria das pessoas."];
    if (aqi <= 150) return ["Reduza atividades físicas intensas ao ar livre.", "Grupos sensíveis devem evitar exposição prolongada."];
    if (aqi <= 200) return ["Evite atividades ao ar livre.", "Mantenha janelas fechadas para evitar entrada de ar poluído."];
    if (aqi <= 300) return ["Evite qualquer esforço externo.", "Use purificadores de ar se possível."];
    return ["Permaneça em locais fechados e protegidos.", "Mantenha portas e janelas vedadas."];
};

const useAirQuality = (latitude: number | null, longitude: number | null) => {
    const [airQuality, setAirQuality] = useState<AirQualityData>({
        aqi: null,
        description: null,
        longDescription: null,
        recommendations: [],
        loading: false,
        error: null,
    });

    useEffect(() => {
        if (latitude === null || longitude === null) return;

        const fetchAirQuality = async () => {
            setAirQuality((prev) => ({ ...prev, loading: true, error: null }));
            try {
                const response = await axios.get(
                    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=us_aqi`
                );
                const data = response.data;
                const aqiValue = data.current.us_aqi;
                setAirQuality({
                    aqi: aqiValue,
                    description: getAQIDescription(aqiValue),
                    longDescription: getAQILongDescription(aqiValue),
                    recommendations: getAQIRecommendations(aqiValue),
                    loading: false,
                    error: null,
                });
            } catch (err) {
                setAirQuality((prev) => ({
                    ...prev,
                    loading: false,
                    error: axios.isAxiosError(err) ? err.message : "Ocorreu um erro ao carregar IQA",
                }));
            }
        };

        fetchAirQuality();
    }, [latitude, longitude]);

    return airQuality;
};

export default useAirQuality;
