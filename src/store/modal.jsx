import { create } from "zustand";

export const useModal = create((set, get) => ({
    content: {
        html: null,
        state: false,
        title: "",
        description: ""
    },
    open: (content) => set({ content }),
    close: () => {
        set({
            content: {
                ...get().content,
                state: false
            }
        });
    }
}));
