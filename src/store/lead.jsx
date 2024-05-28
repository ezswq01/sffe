import { dummyLead } from "@/const/data";
import { create } from "zustand";

export const useLead = create((set) => ({
    data: false,
    get: async () => {
        const dummy = await new Promise(
            (resolve) =>  setTimeout(() => resolve(dummyLead), 1000)
        );
        set({ data: dummy });
    },
    set: (data) => set({ data })
}));
