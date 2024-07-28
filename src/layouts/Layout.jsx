import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { menu } from "@/const/data";
import { cx } from "class-variance-authority";
import { Link, Outlet } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDataStore } from "@/store/data";
import { Fragment, useState } from "react";

export function LayoutWithNavbar() {
    const setting = useDataStore((state) => state.setting);
    const [ isOpen, setIsOpen ] = useState(false);

    return (
        <div className="flex flex-col min-h-screen w-full bg-muted">
            <div className="h-[75px] bg-white flex items-center fixed top-0 left-0 w-full">
                <div className="lg:p-8 p-4 flex gap-8 w-full">
                    {menu.map((item, index) => (
                        <Fragment key={index}>
                            {item.children ? (
                                <DropdownMenu>
                                    <DropdownMenuTrigger 
                                        className={
                                            item.isShow 
                                                ? "lg:block hidden relative group" 
                                                : "hidden"
                                        }
                                    >
                                        <span
                                            className={cx(
                                                "text-muted-foreground hover:text-foreground",
                                                "whitespace-nowrap",
                                                "flex gap-2 items-center"
                                            )}
                                        >
                                            <span>{item.icon}</span>
                                            {item.title}
                                            <div 
                                                className={cx(
                                                    "absolute bottom-0 left-0 w-0 h-[1px]",
                                                    "bg-muted-foreground group-hover:w-full",
                                                    "transition-all duration-300",
                                                )} 
                                            />
                                        </span>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        {item.children.map((child, index) => (
                                            <Fragment key={index}>
                                                {child.isShow && (
                                                    <DropdownMenuItem key={index}>
                                                        {!child.element ? (
                                                            <Link 
                                                                to={child.link}
                                                                className="flex gap-[8px] items-center w-full"
                                                            >
                                                                {child.title}
                                                            </Link>
                                                        ) : (
                                                            <>{child.element}</>
                                                        )}
                                                    </DropdownMenuItem>
                                                )}
                                            </Fragment>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            ) : ( 
                                <Link
                                    key={index}
                                    to={item.link}
                                    className={cx(
                                        "text-muted-foreground hover:text-foreground",
                                        "whitespace-nowrap relative group",
                                        "flex gap-2 items-center",
                                        item.isShow ? "lg:flex hidden" : "hidden"
                                    )}
                                >
                                    <span>{item.icon}</span>
                                    {item.title}
                                    <div 
                                        className={cx(
                                            "absolute bottom-0 left-0 w-0 h-[1px]",
                                            "bg-muted-foreground group-hover:w-full",
                                            "transition-all duration-300",
                                        )} 
                                    />
                                </Link>
                            )}
                        </Fragment>
                    ))}
                    <Sheet open={isOpen}>
                        <SheetTrigger asChild>
                            <Button
                                size="icon"
                                variant="outline"
                                className="shrink-0 md:hidden"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle navigation menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <nav className="grid gap-6 text-lg font-medium">
                                {menu.map((item, index) => (
                                    <Fragment key={index}>
                                        {item.children ? (
                                            <DropdownMenu>
                                                <DropdownMenuTrigger 
                                                    onClick={() => setIsOpen(false)}
                                                    className={
                                                        item.isShow 
                                                            ? "block relative group" 
                                                            : "hidden"
                                                    }
                                                >
                                                    <span
                                                        className={cx(
                                                            "text-muted-foreground hover:text-foreground",
                                                            "whitespace-nowrap",
                                                            "flex gap-2 items-center"
                                                        )}
                                                    >
                                                        <span>{item.icon}</span>
                                                        {item.title}
                                                        <div 
                                                            className={cx(
                                                                "absolute bottom-0 left-0 w-0 h-[1px]",
                                                                "bg-muted-foreground group-hover:w-full",
                                                                "transition-all duration-300",
                                                            )} 
                                                        />
                                                    </span>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    {item.children.map((child, index) => (
                                                        <Fragment key={index}>
                                                            {child.isShow && (
                                                                <DropdownMenuItem key={index}>
                                                                    <Link 
                                                                        onClick={() => setIsOpen(false)}
                                                                        to={child.link}
                                                                        className="flex gap-[8px] items-center w-full"
                                                                    >
                                                                        {child.title}
                                                                    </Link>
                                                                </DropdownMenuItem>
                                                            )}
                                                        </Fragment>
                                                    ))}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        ) : ( 
                                            <Link
                                                onClick={() => setIsOpen(false)}
                                                key={index}
                                                to={item.link}
                                                className={cx(
                                                    "text-muted-foreground hover:text-foreground",
                                                    "whitespace-nowrap relative group",
                                                    "flex gap-2 items-center",
                                                    item.isShow ? "flex" : "hidden"
                                                )}
                                            >
                                                <span>{item.icon}</span>
                                                {item.title}
                                                <div 
                                                    className={cx(
                                                        "absolute bottom-0 left-0 w-0 h-[1px]",
                                                        "bg-muted-foreground group-hover:w-full",
                                                        "transition-all duration-300",
                                                    )} 
                                                />
                                            </Link>
                                        )}
                                    </Fragment>
                                ))}
                            </nav>
                        </SheetContent>
                    </Sheet>
                    <img 
                        src={setting?.app_logo || ""}
                        className="h-[35px] ml-auto" 
                    />
                </div>
            </div>
            <div className="mt-[75px] h-[calc(100vh-75px)] overflow-y-auto overflow-x-hidden">
                <div className="lg:p-8 p-4">
                    <div className="flex flex-col gap-4">
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    );
}
