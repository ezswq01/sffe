import {dummyUser} from "@/const/data";
import {create} from "zustand";

export const useUser = create((set) => ({
    data: false,
    get: async () => {
        const dummy = await new Promise((resolve) => setTimeout(() => resolve(dummyUser), 1000));
        set({data: dummy});
    },
    set: (data) => set({data})
}));
