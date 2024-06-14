import {dummyLeadStatusWithLeads, dummyShowLead} from "@/const/data";
import {create} from "zustand";
import {apiError} from "./global";
import toast from "react-hot-toast";

export const useLead = create((set, get) => ({
    data: false,
    set: (data) => set({data}),
    get: async () => {
        try {
            set({data: false});
            const dummy = await new Promise((resolve) => setTimeout(() => resolve(dummyLeadStatusWithLeads), 1000));
            set({data: dummy});
        } catch (error) {
            apiError(error);
            set({data: false});
        }
    },
    detail: false,
    show: async (id) => {
        set({detail: false});
        try {
            const res = await new Promise((resolve) => setTimeout(() => resolve(dummyShowLead), 1000));
            set({detail: res});
        } catch (error) {
            apiError(error);
            set({detail: false});
        }
    },
    store: async (data) => {
        try {
            await new Promise((resolve) => setTimeout(() => resolve(dummyShowLead), 1000));
            toast.success("Lead created successfully.");
            await get().show();
            return true;
        } catch (error) {
            apiError(error);
            return false;
        }
    },

    // form
    storeAssignUser: async (data) => {
        try {
            await new Promise((resolve) => setTimeout(() => resolve(dummyLeadStatusWithLeads), 1000));
            toast.success("User assigned successfully.");
            await get().show();
            return true;
        } catch (error) {
            apiError(error);
            return false;
        }
    },
    updateLead: async (id, data) => {
        try {
            await new Promise((resolve) => setTimeout(() => resolve(dummyShowLead), 1000));
            toast.success("Lead updated successfully.");
            await get().show();
            return true;
        } catch (error) {
            apiError(error);
            return false;
        }
    },
    moveStatus: async (id, data) => {
        try {
            await new Promise((resolve) => setTimeout(() => resolve(dummyShowLead), 1000));
            toast.success("Lead moved successfully.");
            await get().get();
            return true;
        } catch (error) {
            apiError(error);
            return false;
        }
    },
}));
