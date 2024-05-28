import logo from "@/assets/logo.png";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { menu } from "@/const/data";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LayoutDashboard, Menu } from "lucide-react";
import { Fragment, useState } from "react";
import { useAuth } from "@/store/login";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const SidebarSheet = () => {
    const user = useAuth((state) => state.data);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Sheet open={isOpen} onOpenChange={() => setIsOpen(!isOpen)}>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent onOpenAutoFocus={(e) => e.preventDefault()} side="left" className="flex flex-col">
                <nav className="grid gap-2 text-md font-medium">
                    <div className="flex items-center gap-2 font-semibold mb-5">
                        <img src={logo} alt="Alfa Digimedika, Logo." className="h-[40px]" />
                        <span className="font-bold">SALES-FORCE</span>
                    </div>
                    {menu.map((item, index) => (
                        <Fragment key={index}>
                            {/* {item.permission.includes(user.user.role) && ( */}
                                <Fragment>
                                    {item.children ? (
                                        <Accordion type="single" collapsible>
                                            <AccordionItem value="item-1" className="border-b-0">
                                                <AccordionTrigger
                                                    className="
                                                          px-3
                                                          py-2
                                                          flex
                                                          gap-3
                                                          items-center
                                                          rounded-lg
                                                          transition-all
                                                          hover:text-primary
                                                          text-muted-foreground
                                                          hover:no-underline
                                                      ">
                                                    <div className="flex gap-3 items-center">
                                                        <span>{item.icon} </span>
                                                        <span>{item.title}</span>
                                                    </div>
                                                </AccordionTrigger>
                                                <AccordionContent
                                                    className="
                                                        flex
                                                        flex-col
                                                        gap-3
                                                        rounded-lg
                                                        transition-all
                                                        hover:text-primary
                                                        text-muted-foreground
                                                        hover:no-underline
                                                        justify-start
                                                        items-start
                                                        py-1
                                                    ">
                                                    {item.children.map((child, index) => (
                                                        <Link
                                                            key={index}
                                                            to={child.link}
                                                            className="
                                                                flex
                                                                ms-[calc(16px+0.75rem+12px)]
                                                                gap-3
                                                                items-center
                                                                rounded-lg
                                                                transition-all
                                                                hover:text-primary
                                                                text-muted-foreground
                                                                hover:no-underline
                                                            ">
                                                            <span>{child.title}</span>
                                                        </Link>
                                                    ))}
                                                </AccordionContent>
                                            </AccordionItem>
                                        </Accordion>
                                    ) : (
                                        <Fragment>
                                            {!item.button ? (
                                                <Link
                                                    className="
                                                        px-3
                                                        py-2
                                                        flex
                                                        gap-3
                                                        items-center
                                                        rounded-lg
                                                        transition-all
                                                        hover:text-primary
                                                        text-muted-foreground
                                                        hover:no-underline
                                                    "
                                                    to={item.link}>
                                                    <span>{item.icon} </span>
                                                    <span>{item.title}</span>
                                                </Link>
                                            ) : (
                                                <Fragment>
                                                    {item.button(
                                                        <button
                                                            className="
                                                                px-3
                                                                py-2
                                                                flex
                                                                gap-3
                                                                items-center
                                                                rounded-lg
                                                                transition-all
                                                                hover:text-primary
                                                                text-muted-foreground
                                                                hover:no-underline
                                                            ">
                                                            <span>{item.icon} </span>
                                                            <span>{item.title}</span>
                                                        </button>
                                                    )}
                                                </Fragment>
                                            )}
                                        </Fragment>
                                    )}
                                </Fragment>
                            {/* )} */}
                        </Fragment>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    );
};
