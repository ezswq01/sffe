import { dummySetting } from "@/const/data";
import { create } from "zustand";
import { apiError } from "./global";
import toast from "react-hot-toast";

export const useSetting = create((set, get) => ({
    data: false,
    get: async () => {
        try {
            const dummy = await new Promise((resolve) => setTimeout(() => resolve(dummySetting), 1000));
            set({data: dummy});
        } catch (error) {
            apiError(error);
            set({data: false});
        }
    },
    update: async (id, data) => {
        try {
            await new Promise((resolve) => setTimeout(() => resolve(dummySetting), 1000));
            toast.success("Lead created successfully.");
            await get().get();
            return true;
        } catch (error) {
            apiError(error);
            return false;
        }
    },
}));
