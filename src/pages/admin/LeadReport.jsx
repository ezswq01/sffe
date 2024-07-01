import { LeadReportFilter } from "@/components/partial/LeadReportFilter";
import { LeadReportTableBody } from "@/components/partial/LeadReportTableBody";
import { LeadReportTableHead } from "@/components/partial/LeadReportTableHead";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFetch } from "@/hooks/useFetch";
import { useBreadcrumb } from "@/store/breadcrumb";
import { useLeadReport } from "@/store/lead-report";
import { useProduct } from "@/store/product";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const LeadReport = () => {
    const breadcrumb = useBreadcrumb((state) => state.leadReport);
    const products = useProduct((state) => state.data);
    const leadReport = useLeadReport((state) => state.data);
    const getProducts = useProduct((state) => state.get);
    const getLeadReport = useLeadReport((state) => state.get);
    useFetch({
        fetchFunction: getProducts,
        dep: [],
        additionalParams: {}
    });
    useFetch({
        fetchFunction: getLeadReport,
        dep: [],
        additionalParams: {}
    });
    if (!products || !leadReport) return <Loader className="w-8 h-8 animate-spin" />;
    return (
        <Fragment>
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Filter</CardTitle>
                </CardHeader>
                <CardContent>
                    <LeadReportFilter />
                </CardContent>
            </Card>
            <Card className="whitespace-nowrap">
                <CardHeader>
                    <CardTitle>Lead Report</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <table className="w-full border-collapse border border-muted-foreground/50">
                        <LeadReportTableHead products={products} />
                        <LeadReportTableBody data={leadReport} products={products} />
                    </table>
                </CardContent>
            </Card>
        </Fragment>
    );
};
