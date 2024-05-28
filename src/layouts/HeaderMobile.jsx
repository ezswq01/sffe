import logo from "@/assets/logo.png";

import { Fragment } from "react";
import { Link } from "react-router-dom";
import { menu } from "@/const/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const HeaderMobile = () => {
    return (
        <div className="hidden border-r md:block">
            <div className="flex h-full max-h-screen flex-col gap-2">
                <div className="flex h-14 items-center border-b px-4 lg:min-h-[60px] lg:px-6">
                    <div className="flex items-center gap-2 font-semibold">
                        <img src={logo} alt="Alfa Digimedika, Logo." className="h-[40px]" />
                        <span className="font-bold">SALES-FORCE</span>
                    </div>
                </div>
                <div className="flex-1">
                    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                        {menu.map((item, index) => (
                            <Fragment key={index}>
                                {/* {item.permission.includes(user.user.role) && ( */}
                                <Fragment>
                                    {item.children ? (
                                        <Accordion type="single" collapsible>
                                            <AccordionItem
                                                value="item-1"
                                                className="border-b-0">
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
                                    )}
                                </Fragment>
                                {/* )} */}
                            </Fragment>
                        ))}
                    </nav>
                </div>
            </div>
        </div>
    );
};
