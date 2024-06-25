import { create } from "zustand";
import { apiError } from "./global";
import { apiDomain, token } from "@/lib/utils";
import toast from "react-hot-toast";
import axios from "axios";

export const useSetting = create((set, get) => ({
    data: false,
    get: async ({
        cancelToken = null
    }) => {
        set({
            data: false
        });
        try {
            const res = await axios({
                method: "get",
                url: `${apiDomain()}/settings`,
                cancelToken: cancelToken,
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": "Bearer " + token()
                }
            });
            set({
                data: res.data.data
            });
        } catch (error) {
            apiError(error);
            set({
                data: false
            });
        }
    },
    update: async (data) => {
        try {
            await axios({
                method: "post",
                url: `${apiDomain()}/settings`,
                data: data,
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Accept": "application/json",
                    "Authorization": "Bearer " + token()
                }
            });
            toast.success("Setting updated successfully.");
            await get().get({
                cancelToken: null
            });
            return true;
        } catch (error) {
            apiError(error);
            return false;
        }
    }
}));
