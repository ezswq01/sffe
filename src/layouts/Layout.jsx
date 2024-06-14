import {menu} from "@/const/data";
import {cx} from "class-variance-authority";
import {Link, Outlet} from "react-router-dom";
import {Sheet, SheetContent, SheetTrigger} from "@/components/ui/sheet";
import {Menu} from "lucide-react";
import {Button} from "@/components/ui/button";

export function LayoutWithNavbar() {
    return (
        <div className="flex flex-col min-h-screen w-full bg-muted">
            <div className="h-[75px] bg-white flex items-center fixed top-0 left-0 w-full">
                <div className="lg:p-8 p-4 flex gap-8">
                    {menu.map((item, index) => (
                        <Link
                            key={index}
                            to={item.link}
                            className={cx(
                                "text-muted-foreground hover:text-foreground",
                                "whitespace-nowrap",
                                "lg:flex hidden gap-2 items-center",
                            )}
                        >
                            <span>{item.icon}</span>
                            {item.title}
                        </Link>
                    ))}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                size="icon"
                                variant="outline"
                                className="shrink-0 md:hidden"
                            >
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle navigation menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <nav className="grid gap-6 text-lg font-medium">
                                {menu.map((item, index) => (
                                    <Link
                                        key={index}
                                        to={item.link}
                                        className={cx(
                                            "text-muted-foreground hover:text-foreground",
                                            "whitespace-nowrap",
                                            "flex gap-2 items-center",
                                        )}
                                    >
                                        <span>{item.icon}</span>
                                        {item.title}
                                    </Link>
                                ))}
                            </nav>
                        </SheetContent>
                    </Sheet>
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
