import { Fragment } from "react";
import { Link } from "react-router-dom";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function BreadcrumbIo({ breadcrumbs }) {
    return (
        <Breadcrumb className="hidden md:flex">
            <BreadcrumbList>
                {breadcrumbs.map((breadcrumb, index) => {
                    if (breadcrumb.seperator) {
                        return (
                            <Fragment key={index}>
                                <BreadcrumbItem key={index}>
                                    <BreadcrumbLink asChild>
                                        <Link to={breadcrumb.link}>{breadcrumb.label}</Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator />
                            </Fragment>
                        );
                    } else {
                        return (
                            <BreadcrumbItem key={index}>
                                <BreadcrumbPage>{breadcrumb.label}</BreadcrumbPage>
                            </BreadcrumbItem>
                        );
                    }
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
