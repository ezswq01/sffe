import { LeadReportTableBody } from '@/components/partial/LeadReportTableBody'
import { LeadReportTableHead } from '@/components/partial/LeadReportTableHead'
import { paramsFilterFormatter } from '@/helpers/h';
import { useFetch } from '@/hooks/useFetch';
import { rupiah } from '@/lib/utils';
import { useDataStore } from '@/store/data';
import { cx } from 'class-variance-authority';
import { Loader } from 'lucide-react';
import { Fragment } from 'react';

export const LeadReportUserAll = () => {

    const {
        product,
        rt,
        reportingDataFilter
    } = useDataStore();

    const {
        data: leadReport,
    } = useFetch({
        url: "/dashboards/leads/reporting/users-all?" + new URLSearchParams({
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
            <thead>
                <tr>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal",
                            "border border-muted-foreground/50"
                        )}
                    >
                        Region
                    </th>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal",
                            "border border-muted-foreground/50"
                        )}
                    >
                        Branch
                    </th>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        User
                    </th>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        Reguler
                    </th>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        AdHoc
                    </th>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        Total Value
                    </th>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        Sales Budget
                    </th>
                    <th
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        % Achievement
                    </th>
                </tr>
            </thead>
            <tbody>
                {leadReport.map((d, key) => (
                    <tr key={key}>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal",
                                "border border-muted-foreground/50",
                                "uppercase"
                            )}
                        >
                            {d.region_name || "Unknown"}
                        </td>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal text-end",
                                "border border-muted-foreground/50"
                            )}
                        >
                            {d.branch_name}
                        </td>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal text-end",
                                "border border-muted-foreground/50"
                            )}
                        >
                            {d.name}
                        </td>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal text-end",
                                "border border-muted-foreground/50"
                            )}
                        >
                            {rupiah(d.total_reguler)}
                        </td>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal text-end",
                                "border border-muted-foreground/50"
                            )}
                        >
                            {rupiah(d.total_adhoc)}
                        </td>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal text-end",
                                "border border-muted-foreground/50"
                            )}
                        >
                            {rupiah(d.total_value)}
                        </td>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal text-end",
                                "border border-muted-foreground/50"
                            )}
                        >
                            {rupiah(d.value_price)}
                        </td>
                        <td
                            className={cx(
                                "px-3 py-1 font-normal text-end",
                                "border border-muted-foreground/50"
                            )}
                        >
                            {(d.total_leads_with_master_lead_id_5 / d.total_leads) * 100}%
                        </td>
                    </tr>
                ))}
                <tr>
                    <td
                        colSpan={3}
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        <span className="font-bold">Total</span>
                    </td>
                    <td
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        {rupiah(leadReport.reduce((acc, d) => acc + parseInt(d.total_reguler), 0))}
                    </td> 
                    <td
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        {rupiah(leadReport.reduce((acc, d) => acc + parseInt(d.total_adhoc), 0))}
                    </td>
                    <td
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        {rupiah(leadReport.reduce((acc, d) => acc + parseInt(d.total_value), 0))}
                    </td>
                    <td
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        {rupiah(leadReport.reduce((acc, d) => acc + parseInt(d.value_price), 0))}
                    </td>
                    <td
                        className={cx(
                            "px-3 py-1 font-normal text-end",
                            "border border-muted-foreground/50"
                        )}
                    >
                        {((leadReport.reduce((acc, d) => acc + parseInt(d.total_leads_with_master_lead_id_5), 0) / leadReport.reduce((acc, d) => acc + parseInt(d.total_leads), 0)) * 100).toFixed(2)}%
                    </td>
                </tr>
            </tbody>
        </table>
    )
}
