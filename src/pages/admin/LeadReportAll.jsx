import { LeadReportTableBody } from '@/components/partial/LeadReportTableBody'
import { LeadReportTableHead } from '@/components/partial/LeadReportTableHead'
import { paramsFilterFormatter } from '@/helpers/h';
import { useFetch } from '@/hooks/useFetch';
import { useDataStore } from '@/store/data';
import { Loader } from 'lucide-react';

export const LeadReportAll = () => {

    const {
        product,
        rt,
        reportingDataFilter
    } = useDataStore();

    const {
        data: leadReport,
    } = useFetch({
        url: "/dashboards/leads/reporting?" + new URLSearchParams({
            ...paramsFilterFormatter(reportingDataFilter),
            user_ids: reportingDataFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: reportingDataFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: reportingDataFilter?.region_ids?.map((i) => i.value).join(",") || "",
        }),
        method: "GET",
        dep: [rt],
    });
    
    if (!product || !leadReport) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <table className="w-full border-collapse rounded-md border border-muted-foreground/50">
            <LeadReportTableHead products={product} />
            <LeadReportTableBody data={leadReport} products={product} />
        </table>
    )
}
