import { dummyLead } from "@/const/data";
import { create } from "zustand";
import { apiError } from "./global";

export const useLeadReport = create((set, get) => ({
    data: false,
    get: async ({
        cancelToken = null
    }) => {
        try {
            set({data: false})
            const dummy = await new Promise((resolve) => setTimeout(() => resolve(dummyLead), 1000));
            set({data: dummy});
        } catch (error) {
            apiError(error);
            set({data: false});
        }
    },
}));
