import { useMemo } from "preact/hooks";
import type { Episode } from "../type";
import Cell from "./cell";

interface HeatmapProps {
    episodes: Episode[];
}

const Heatmap: React.FC<HeatmapProps> = ({ episodes: data }) => {
    // 1. Procesamiento de dimensiones
    const { seasons, maxEpisodes, dataMap } = useMemo(() => {
        const seasonsSet = [...new Set(data.map((d) => d.seasonNumber))].sort((a, b) => a - b);
        const maxEp = Math.max(...data.map((d) => d.episodeNumber));

        // Mapa para acceso rápido: "S-E" -> data
        const map = new Map<string, Episode>();
        data.forEach((item) => {
            map.set(`${item.seasonNumber}-${item.episodeNumber}`, item);
        });

        return { seasons: seasonsSet, maxEpisodes: maxEp, dataMap: map };
    }, [data]);

    // Generar array de episodios para las filas (1 al maxEpisodes)
    const episodeRows = Array.from({ length: maxEpisodes }, (_, i) => i + 1);

    return (
        <div className="w-full rounded-xl shadow-lg border border-gray-600">
            <div className="">
                <table className="w-full border-separate border-spacing-0">
                    <thead>
                        <tr>
                            {/* Esquina superior izquierda vacía o con etiqueta */}
                            <th className="p-2 border-b border-r border-gray-600 sticky left-0 text-xs font-bold text-white uppercase tracking-widest min-w-[20px]">
                                E \ S
                            </th>
                            {/* Cabeceras de Temporadas (Columnas) */}
                            {seasons.map((s) => (
                                <th
                                    key={s}
                                    className="p-2 border-b border-r border-gray-600  text-sm font-bold text-white min-w-[40px]"
                                >
                                    S{s}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {episodeRows.map((epNum) => (
                            <tr key={epNum} className="group">
                                {/* Etiqueta de Fila (Número de Episodio) */}
                                <td className="p-3 border-r border-b border-gray-600 sticky left-0 z-10 text-center font-bold text-white text-sm">
                                    {epNum}
                                </td>

                                {/* Celdas de Datos */}
                                {seasons.map((sNum) => {
                                    const episode = dataMap.get(`${sNum}-${epNum}`);
                                    const rating = episode?.averageRating || 0;

                                    return (
                                        <Cell
                                            key={`${sNum}-${epNum}`}
                                            rating={rating}
                                        />
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Heatmap
