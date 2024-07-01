import {dummyLeadStatusWithLeads, dummyShowLead} from "@/const/data";
import {create} from "zustand";
import {apiError} from "./global";
import toast from "react-hot-toast";
import axios from "axios";
import { useAuth } from "./login";

export const useLead = create((set, get) => ({
    data: false,
    set: (data) => set({data}),
    get: async ({
        cancelToken = null
    }) => {
        try {
            set({data: false});
            const dummy = await axios({
                method: "GET",
                url: `${import.meta.env.VITE_BASE_URL}/api/leads/search`,
                cancelToken: cancelToken,
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + useAuth.getState().data.token,
                }
            });
            set({data: dummy.data.data});
        } catch (error) {
            apiError(error);
            set({data: false});
        }
    },
    detail: false,
    show: async ({
        id,
        cancelToken = null
    }) => {
        set({detail: false});
        try {
            const res = await new Promise((resolve) => setTimeout(() => resolve(dummyShowLead), 1000));
            set({detail: res});
        } catch (error) {
            apiError(error);
            set({detail: false});
        }
    },
    store: async ({
        data
    }) => {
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
    storeAssignUser: async ({
        data
    }) => {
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
    updateLead: async ({
        data,
        id
    }) => {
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
    moveStatus: async ({
        data,
        id
    }) => {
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
