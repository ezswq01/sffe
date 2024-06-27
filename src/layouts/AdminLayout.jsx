import toast from "react-hot-toast";

import { useAuth } from "@/store/login";
import { Navigate, Outlet } from "react-router-dom";
import { useSetting } from "@/store/setting";
import { useFetch } from "@/hooks/useFetch";

export function AdminLayout() {
    const user = useAuth((state) => state.data);
    const getSetting = useSetting((state) => state.get);

    useFetch({
        fetchFunction: getSetting,
        dep: []
    })

    if (!user) {
        return <Navigate to="/auth/login" />;
    }

    if (user && user?.user?.role !== "admin") {
        toast.error("You don't have permission to access this page.");
        return <Navigate to="/auth/login" />;
    }

    return <Outlet />;
}
