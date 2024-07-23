import toast from "react-hot-toast";

import { useAuth } from "@/store/login";
import { Navigate, Outlet } from "react-router-dom";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";

export function AdminLayout() {
    const {
        data: user
    } = useAuth();

    const {
        setSetting,
        setting
    } = useDataStore();
    
    useFetch({
        method: "GET",
        url: "/settings",
        condition: !setting,
        f: (d) => {
            if (!setting) {
                setSetting(d);
            }
        }
    });

    if (!user) {
        return <Navigate to="/auth/login" />;
    }

    // if (user && user?.user?.role !== "admin") {
    //     toast.error("You don't have permission to access this page.");
    //     return <Navigate to="/auth/login" />;
    // }

    return <Outlet />;
}
