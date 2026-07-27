import { useMemo } from "preact/hooks";
import type { Episode } from "../type";
import Cell from "./cell";
import { useConfig } from "../config.provider";
import { numPad } from "../utils";

interface HeatmapProps {
    episodes: Episode[];
}

const Heatmap = ({ episodes }: HeatmapProps) => {
    const { config } = useConfig();

    const matrix = useMemo(() => {
        const seasons = [...new Set(episodes.map((e) => e.seasonNumber))].sort((a, b) => a - b);
        const maxEpisodes = Math.max(...episodes.map((e) => e.episodeNumber), 0);
        const episodeNumbers = Array.from({ length: maxEpisodes }, (_, i) => i + 1);
        const dataMap = new Map<string, Episode>();

        episodes.forEach((episode) => {
            dataMap.set(`${episode.seasonNumber}-${episode.episodeNumber}`, episode);
        });

        const isHorizontal = config.direction === "horizontal";

        return {
            cornerLabel: isHorizontal ? "S \\ E" : "E \\ S",
            columns: isHorizontal
                ? episodeNumbers.map(ep => ({ key: ep, label: ep }))
                : seasons.map(s => ({ key: s, label: numPad(s, "S") })),
            rows: isHorizontal
                ? seasons.map(s => ({ key: s, label: numPad(s, "S") }))
                : episodeNumbers.map(ep => ({ key: ep, label: ep })),
            cells: isHorizontal
                ? seasons.map(s => episodeNumbers.map(ep => dataMap.get(`${s}-${ep}`)))
                : episodeNumbers.map(ep => seasons.map(s => dataMap.get(`${s}-${ep}`))),
        };
    }, [episodes, config.direction]);

    return (
        <div class="w-full rounded-xl border border-slate-700 bg-slate-900 shadow-2xl overflow-auto max-h-[80vh] custom-scrollbar">
            <table class="border-separate border-spacing-0 min-w-full font-sans">
                {config.showHeaders && (
                    <thead class="sticky top-0 z-30">
                        <tr>
                            {/* Esquina superior izquierda */}
                            <th class="sticky left-0 z-40 bg-slate-800 p-3 border-b border-r border-slate-700 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                                {matrix.cornerLabel}
                            </th>

                            {/* Encabezados de Columnas */}
                            {matrix.columns.map((column) => (
                                <th
                                    key={column.key}
                                    class="bg-slate-800 px-2 py-3 border-b border-r border-slate-700 text-xs font-bold text-slate-300 min-w-[45px] transition-colors hover:bg-slate-700">
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                )}

                <tbody class="divide-y divide-slate-700">
                    {matrix.rows.map((row, rowIndex) => (
                        <tr key={row.key} class="group hover:bg-slate-800/50 transition-colors">
                            {/* Encabezado de Fila (Sticky) */}
                            {config.showHeaders && (
                                <td class="sticky left-0 z-20 bg-slate-800 p-2 border-r border-slate-700 text-center font-bold text-slate-300 text-xs shadow-[2px_0_5px_rgba(0,0,0,0.3)] group-hover:bg-slate-700 transition-colors">
                                    {row.label}
                                </td>
                            )}

                            {/* Celdas de Datos */}
                            {matrix.cells[rowIndex].map((episode, colIndex) => (
                                <td
                                    key={`${row.key}-${matrix.columns[colIndex].key}`}
                                    class="p-0 border-r border-b border-slate-700/50 last:border-r-0">
                                    <Cell episode={episode} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Heatmap;
