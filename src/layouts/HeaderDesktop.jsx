import { CircleUser, BellDot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/store/login";
import { SidebarSheet } from "@/components/ui/sidebar-sheet";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

export const HeaderDesktop = () => {
    const user = useAuth((state) => state.data);
    const postLogout = useAuth((state) => state.postLogout);
    return (
        <header className="flex h-14 items-center gap-4 border-b px-4 lg:min-h-[60px] lg:px-6">
            <SidebarSheet />
            <div className="w-full flex-1 hidden md:block">
                <div className="text-sm text-muted-foreground flex gap-1 items-center">
                    Powered By :
                    <Button
                        variant="link"
                        className="m-0 p-0"
                        onClick={() => {
                            window.location.href = "https://instagram.com/dirait.sh";
                        }}>
                        DIRAIT
                    </Button>
                </div>
            </div>
            <Link to="/supplier/notifications">
                <Button
                    variant="secondary"
                    size="icon"
                    className="rounded-full sm:hidden inline-flex">
                    <BellDot className="h-5 w-5" />
                    <span className="sr-only">Toggle notification menu</span>
                </Button>
            </Link>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="icon" className="rounded-full">
                        <CircleUser className="h-5 w-5" />
                        <span className="sr-only">Toggle user menu</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="cursor-pointer">
                        <Link to="/supplier/change-password">Change Password</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={postLogout} className="cursor-pointer">
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </header>
    );
};
