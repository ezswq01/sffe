import { dummySegments } from "@/const/data";
import { create } from "zustand";
import { apiError } from "./global";

export const useSegment = create((set, get) => ({
    data: false,
    get: async ({
        cancelToken = null
    }) => {
        try {
            const dummy = await new Promise((resolve) => setTimeout(() => resolve(dummySegments), 1000));
            set({data: dummy});
        } catch (error) {
            apiError(error);
            set({data: false});
        }
    },
}));
