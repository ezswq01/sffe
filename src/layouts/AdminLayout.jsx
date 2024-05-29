import toast from "react-hot-toast";

import { useAuth } from "@/store/login";
import { Navigate, Outlet } from "react-router-dom";

export function AdminLayout() {
    const user = useAuth((state) => state.data);

    // if (!user) {
    //     return <Navigate to="/auth/login" />;
    // }

    // if (user && user?.user?.role !== "admin") {
    //     toast.error("You don't have permission to access this page.");
    //     return <Navigate to="/auth/login" />;
    // }

    return <Outlet />;
}
