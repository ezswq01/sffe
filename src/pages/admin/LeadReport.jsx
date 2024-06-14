import { LeadReportTableBody } from "@/components/partial/LeadReportTableBody";
import { LeadReportTableHead } from "@/components/partial/LeadReportTableHead";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { dummyProducts } from "@/const/data";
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
    useFetch(getProducts);
    useFetch(getLeadReport);
    if (!products || !leadReport) return <Loader className="w-3 h-3 animate-spin" />;
    return (
        <Fragment>
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <div className="p-3 bg-white overflow-x-auto whitespace-nowrap">
                <table className="w-full border-collapse border border-muted-foreground/50">
                    <LeadReportTableHead products={products} />
                    <LeadReportTableBody data={leadReport} products={products} />
                </table>
            </div>
        </Fragment>
    );
};
