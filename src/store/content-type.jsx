import {dummyContentType} from "@/const/data";
import {create} from "zustand";

export const useContentType = create((set) => ({
    data: false,
    get: async ({
        cancelToken = null
    }) => {
        const dummy = await new Promise((resolve) => setTimeout(() => resolve(dummyContentType), 1000));
        set({data: dummy});
    },
    set: (data) => set({data})
}));
