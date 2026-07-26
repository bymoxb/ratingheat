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

export function palleteColorLogic(rating: number) {
    if (rating >= 9.0) return 'bg-emerald-700 text-white';
    if (rating >= 8.5) return 'bg-emerald-500 text-white';
    if (rating >= 8.0) return 'bg-lime-500 text-black';
    if (rating >= 7.5) return 'bg-yellow-400 text-black';
    if (rating >= 7.0) return 'bg-orange-400 text-black';
    if (rating >= 6.0) return 'bg-orange-600 text-white';
    if (rating > 0) return 'bg-red-700 text-white';
    return 'bg-gray-100 text-transparent'; // Sin datos
};

export function numPad(value: string | number | undefined, prefix: string = "") {
    if (value == undefined) value = ""
    if (typeof value == "number") value = value + ""
    return (prefix ?? "") + (value).padStart(2, "0")
}
