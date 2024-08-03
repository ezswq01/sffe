import { LeadReportTableBody } from '@/components/partial/LeadReportTableBody'
import { LeadReportTableHead } from '@/components/partial/LeadReportTableHead'
import { paramsFilterFormatter } from '@/helpers/h';
import { useFetch } from '@/hooks/useFetch';
import { rupiah } from '@/lib/utils';
import { useDataStore } from '@/store/data';
import { cx } from 'class-variance-authority';
import { Loader } from 'lucide-react';
import { Fragment } from 'react';

export const LeadReportUser = () => {

    const {
        product,
        rt,
        reportingDataFilter
    } = useDataStore();

    const {
        data: leadReport,
    } = useFetch({
        url: "/dashboards/leads/reporting/users?" + new URLSearchParams({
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
                        Branch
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
                        Value
                    </th>
                </tr>
            </thead>
            <tbody>
                {Object.entries(leadReport).map(([key, value]) => (
                    <Fragment key={key}>
                        <tr>
                            <td
                                className={cx(
                                    "px-3 py-5 font-bold text-end",
                                    "border border-muted-foreground/50",
                                )}
                            >
                                {key}
                            </td>
                        </tr>
                        {
                            value.map((d, i) => (
                                <tr key={i}>
                                    <td
                                        className={cx(
                                            "px-3 py-1 font-normal",
                                            "border border-muted-foreground/50",
                                            "uppercase"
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
                                        {rupiah(d.total_leads)}
                                    </td>
                                </tr>
                            ))
                        }
                        <tr>
                            <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end bg-primary text-white",
                                    "border border-muted-foreground/50",
                                )}
                            >
                                TOTAL
                            </td>
                            <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end bg-primary text-white",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                {rupiah(value.reduce((a, b) => a + parseInt(b.total_reguler), 0))}
                            </td>
                            <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end bg-primary text-white",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                {rupiah(value.reduce((a, b) => a + parseInt(b.total_adhoc), 0))}
                            </td>
                            <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end bg-primary text-white",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                {rupiah(value.reduce((a, b) => a + parseInt(b.total_leads), 0))}
                            </td>
                        </tr>
                    </Fragment>
                ))}
            </tbody>
        </table>
    )
}
