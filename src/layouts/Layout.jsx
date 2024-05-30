
import { useAuth } from "@/store/login";
import { Outlet } from "react-router-dom";
import { HeaderDesktop } from "./HeaderDesktop";
import { HeaderMobile } from "./HeaderMobile";

export function Layout() {
    const user = useAuth((state) => state.data);
    const postLogout = useAuth((state) => state.postLogout);

    // if (!user) {
    //     return <Navigate to="/auth/login" />;
    // }

    return (
        <div className="grid h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] text-sm">
            <HeaderMobile />
            <div className="flex flex-col w-full overflow-x-auto">
                <HeaderDesktop />
                <div className="bg-muted/40 lg:h-[calc(100vh-60px)] h-[calc(100vh-14px)]">
                    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 mx-auto h-full overflow-y-auto">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
}
