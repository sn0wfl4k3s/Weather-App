import { useMemo } from 'react';

export const useTemperatureInfo = (temperature: number | null) => {
    const info = useMemo(() => {
        if (temperature === null) return "Carregando dados de temperatura...";

        if (temperature < 0) {
            return "Frio congelante! Cuidado com o gelo e vista-se em camadas.";
        } else if (temperature < 10) {
            return "Está bem frio. Um casaco pesado e cachecol são recomendados.";
        } else if (temperature < 20) {
            return "Clima fresco. Uma jaqueta ou suéter seria confortável.";
        } else if (temperature < 30) {
            return "Quente e agradável. Ótimo clima para atividades ao ar livre.";
        } else {
            return "Está calor lá fora! Mantenha-se hidratado e procure sombra.";
        }
    }, [temperature]);

    return info;
};

export default useTemperatureInfo;
