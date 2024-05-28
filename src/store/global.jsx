import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { create } from "zustand";

export const apiError = (error) => {
    if (error.response?.data?.error) {
        const message = Object.values(error.response.data.error).map((error) => {
            return error[0] + "\n";
        });
        toast.error(message);
        return false;
    }
    if (error?.request?.status == 401 && error.response?.data?.message == "Unauthenticated.") {
        window.location.href = "/auth/login?type=unauthenticated";
        return false;
    }
    if (error?.request?.status == 403) {
        toast.error("You are not authorized to perform this action.");
        return false;
    }
    if (error.response?.data?.message) {
        toast.error(error.response.data.message);
        return false;
    }
    toast.error(error.message);
    return false;
};

export const apiUserCheck = () => {
    if (!Cookies.get("user")) throw { request: { status: 401 } };
};

export const useLoading = create((set) => ({
    // get fetch loading
    loading: false,
    loadingSet: () => set({ loading: true }),
    loadingUnset: () => set({ loading: false }),

    // post fetch loading
    postLoading: false,
    postLoadingSet: () => set({ postLoading: true }),
    postLoadingUnset: () => set({ postLoading: false }),
}));
