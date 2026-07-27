import classNames from "classnames";
import { Ratings } from "../utils";

export function RatingLegend() {
    return (
        <div className="p-4 flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-2 text-[10px] md:text-xs italic font-semibold uppercase opacity-80">
            {Ratings
                .filter(item => item.min != 0)
                .sort((p, n) => p.min - n.min)
                .map(({ color, label }) => (
                    <div key={label} className="flex items-center gap-1.5">
                        <div className={classNames("w-3 h-3 rounded-sm shrink-0", color)} />
                        <span className="whitespace-nowrap">{label}</span>
                    </div>
                ))}
        </div>
    );
}