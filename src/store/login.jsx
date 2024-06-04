import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";

import { create } from "zustand";
import { apiError } from "./global";

export const useAuth = create((set) => ({
    data: Cookies.get("user") ? JSON.parse(Cookies.get("user")) : false,
    postLogin: async (data) => {
        // POST request to the API
        try {
            const res = await axios({
                method: "POST",
                url: `${import.meta.env.VITE_BASE_URL}/api/login`,
                data: {
                    ...data,
                    remember: true
                },
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json"
                }
            });
            if (res.status == 200 || res.status == 201) {
                const user = {
                    ...res.data.data,
                    user: {
                        ...res.data.data.user,
                        role: res.data.data.user?.roles?.name == "Admin" ? "admin" : ""
                    }
                };
                set({ data: user });
                Cookies.set("user", JSON.stringify(user));
                toast.success("You have been logged in.");
                return user;
            }
            return false;
        } catch (error) {
            apiError(error);
            set({ data: false });
            Cookies.remove("user");
            return false;
        }
    },
    postLogout: () => {
        set({ data: false });
        Cookies.remove("user");
        toast.success("You have been logged out.");
    },
    changePassword: async (data) => {
        try {
            const res = await axios({
                method: "POST",
                url: `${import.meta.env.VITE_BASE_URL}/api/change-password`,
                data: data,
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + JSON.parse(Cookies.get("user")).accessToken,
                }
            });
            if (res.status == 200 || res.status == 201) {
                toast.success("Password changed successfully.");
                return true;
            }
            return false;
        } catch (error) {
            apiError(error);
            return false;
        }
    }
}));
