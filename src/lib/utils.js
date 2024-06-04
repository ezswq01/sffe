import {clsx} from "clsx";
import {twMerge} from "tailwind-merge";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function rupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR"
    }).format(value);
}

export function toSelect(options, value = "id", label = "name") {
    return options.map((option) => ({
        value: option[value],
        label: option[label]
    }));
}
