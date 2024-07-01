import {clsx} from "clsx";
import Cookies from "js-cookie";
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
    return options ? options.map((option) => ({
        value: option[value],
        label: option[label]
    })) : [];
}

export function apiDomain() {
    return import.meta.env.VITE_BE_URL;
}

export function serverDomain() {
    return import.meta.env.VITE_BASE_URL;
}

export function token() {
    return JSON.parse(Cookies.get("user")).token;
}

export function settingEnv() {
    return import.meta.env.VITE_SETTING_SHOW == "true";
}
