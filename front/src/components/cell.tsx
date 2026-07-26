import classNames from "classnames";
import { palleteColorLogic } from "../utils";

const Cell = ({ rating }: { rating: number }) => {

    if (rating == 0) {
        return (
            <div className="w-full h-12 rounded-md" />
        )
    }

    return (
        <td className="p-1 border-b border-r border-gray-600 relative group/cell">
            <div
                className={classNames(
                    "w-full h-10 flex items-center justify-center rounded-md",
                    "cursor-default font-bold text-md",
                    palleteColorLogic(rating),
                    // "transition-all duration-200 hover:scale-105 hover:z-10 hover:shadow-md"
                )}
            >
                {rating.toFixed(1)}
            </div>
        </td>
    )
}

export default Cell;