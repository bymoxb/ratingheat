import classNames from "classnames";
import type { Episode } from "../type";
import { numPad, palleteColorLogic, resolveIMDBLink } from "../utils";

interface CellProps {
    episode: Episode | undefined,
}

const Cell = ({ episode }: CellProps) => {
    const rating = episode?.averageRating ?? 0

    if (!episode) {
        return (
            <div class="w-full h-full min-h-[40px] bg-slate-800/30 backdrop-blur-sm" />
        );
    }

    const bgColor = palleteColorLogic(rating);

    return (
        <a
            class={classNames(
                "relative w-full h-full min-h-[42px] flex items-center justify-center",
                "text-[11px] sm:text-xs font-bold transition-all duration-200",
                "hover:brightness-125 hover:z-10 cursor-pointer",
                bgColor.color,
                bgColor.hoverColor,
                bgColor.textColor,
            )}
            title={`${numPad(episode.seasonNumber, "S") + numPad(episode.episodeNumber, "E")} Rating: ${rating.toFixed(1)}`}
            href={resolveIMDBLink(episode.tconst)}
            target="_blank"
            rel="noopener noreferrer"
        >
            <span class="drop-shadow-sm">
                {rating.toFixed(1)}
            </span>

            <div class="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
        </a>
    );
};

export default Cell;
