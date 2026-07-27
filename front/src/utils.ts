import type { Serie } from "./type";

export function formatNumber(num: number = 0) {
    if (num >= 1_000_000) {
        return (num / 1_000_000)
            .toFixed(num % 1_000_000 === 0 ? 0 : 1)
            .replace(/\.0$/, "") + "M";
    }

    if (num >= 1_000) {
        return (num / 1_000)
            .toFixed(num % 1_000 === 0 ? 0 : 1)
            .replace(/\.0$/, "") + "K";
    }

    return num.toString();
}

export function optionLabel(s: Serie) {
    if (!s) return "";

    let format = "%n (%sy - %ey)"

    format = format.replace("%n", s.primaryTitle);

    if (s.startYear) {
        format = format.replace("%sy", s.startYear + "");
    }

    if (s.endYear) {
        format = format.replace("%ey", s.endYear + "");
    }

    format = format.replace("%ey", "");

    return format;
}

export const Ratings = [
    {
        min: 9.0,
        color: "bg-emerald-700",
        hoverColor: "hover:bg-emerald-600",
        textColor: "text-white",
        label: "Masterpiece",
    },
    {
        min: 8.5,
        color: "bg-emerald-500",
        hoverColor: "hover:bg-emerald-400",
        textColor: "text-white",
        label: "Excellent",
    },
    {
        min: 8.0,
        color: "bg-lime-500",
        hoverColor: "hover:bg-lime-400",
        textColor: "text-black",
        label: "Great",
    },
    {
        min: 7.5,
        color: "bg-yellow-400",
        hoverColor: "hover:bg-yellow-300",
        textColor: "text-black",
        label: "Good",
    },
    {
        min: 7.0,
        color: "bg-amber-500",
        hoverColor: "hover:bg-amber-400",
        textColor: "text-black",
        label: "Average",
    },
    {
        min: 6.0,
        color: "bg-orange-600",
        hoverColor: "hover:bg-orange-500",
        textColor: "text-white",
        label: "Weak",
    },
    {
        min: 5.0,
        color: "bg-red-700",
        hoverColor: "hover:bg-red-600",
        textColor: "text-white",
        label: "Bad",
    },
];


export function palleteColorLogic(rating: number) {
    return (
        Ratings.find(({ min }) => rating >= min) ?? Ratings[Ratings.length - 1]
    );
}


export function numPad(value: string | number | undefined, prefix: string = "") {
    if (value == undefined) value = ""
    if (typeof value == "number") value = value + ""
    return (prefix ?? "") + (value).padStart(2, "0")
}

export function resolveIMDBLink(tconst: string) {
    return `https://www.imdb.com/title/${tconst}`
}