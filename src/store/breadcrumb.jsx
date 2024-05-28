import { create } from "zustand";

export const useBreadcrumb = create((set, get) => ({
    dashboard: [
        {
            label: "Dashboard"
        }
    ],
    changePassword: [
        {
            label: "Dashboard",
            link: "/supplier/dashboard",
            seperator: true
        },
        {
            label: "Change Password"
        }
    ],
}));
