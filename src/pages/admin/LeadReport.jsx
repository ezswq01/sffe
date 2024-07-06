import { LeadReportFilter } from "@/components/partial/LeadReportFilter";
import { LeadReportTableBody } from "@/components/partial/LeadReportTableBody";
import { LeadReportTableHead } from "@/components/partial/LeadReportTableHead";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFetch } from "@/hooks/useFetch";
import { useBreadcrumb } from "@/store/breadcrumb";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const LeadReport = () => {
    const breadcrumb = useBreadcrumb((state) => state.leadReport);

    const {
        product,
        setProduct
    } = useDataStore();

    useFetch({
        method: "GET",
        url: "/products/search?",
        condition: !product,
        f: (d) => {
            if (!product) {
                setProduct(d);
            }
        }
    });

    const {
        data: leadReport,
    } = useFetch({
        url: "/leads/search",
        method: "GET",
    });

    if (!product || !leadReport) return <Loader className="w-3 h-3 animate-spin" />;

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
                        <LeadReportTableHead products={product} />
                        {/* <LeadReportTableBody data={leadReport} products={product} /> */}
                    </table>
                </CardContent>
            </Card>
        </Fragment>
    );
};
