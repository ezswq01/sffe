import { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ArrowLeft } from "lucide-react";

export function BreadcrumbIo({ breadcrumbs }) {
    const navigate = useNavigate();
    return (
        <Breadcrumb className="hidden md:flex">
            <BreadcrumbList>
                <span className="cursor-pointer text-xs" onClick={() => {navigate(-1);}}><ArrowLeft size="14"/></span>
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
