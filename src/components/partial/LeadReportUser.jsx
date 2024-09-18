import { Button } from "@/components/ui/button";
import { paramsFilterFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { rupiah } from "@/lib/utils";
import { useDataStore } from "@/store/data";
import { cx } from "class-variance-authority";
import { Loader, Upload } from "lucide-react";
import moment from "moment";
import { Fragment } from "react";
import { utils, writeFile } from "xlsx";

export const LeadReportUser = () => {
    const {product, rt, reportingDataFilter} = useDataStore();

    const {data: leadReport} = useFetch({
        url:
            "/dashboards/leads/reporting/users?" +
            new URLSearchParams({
                ...paramsFilterFormatter(reportingDataFilter),
                ...(!reportingDataFilter.with_expired ? {is_not_expired: true} : {}),
                ...(reportingDataFilter.near_expired ? {near_expired: true} : {}),
                user_ids: reportingDataFilter?.user_ids?.map((i) => i.value).join(",") || "",
                branch_ids: reportingDataFilter?.branch_ids?.map((i) => i.value).join(",") || "",
                region_ids: reportingDataFilter?.region_ids?.map((i) => i.value).join(",") || "",
                segment_ids: reportingDataFilter?.segment_ids?.map((i) => i.value).join(",") || "",
                product_ids: reportingDataFilter?.product_ids?.map((i) => i.value).join(",") || "",
                master_lead_status_ids: reportingDataFilter?.master_lead_status_ids?.map((i) => i.value).join(",") || "",
            }),
        method: "GET",
        dep: [rt]
    });

    if (!product || !leadReport) return <Loader className="w-3 h-3 animate-spin" />;

    const handleExport = async () => {
        /* fix headers */
        const ws = utils.aoa_to_sheet([
            ["Report Name:", "Branch Leads Report"],
            ["Region:", reportingDataFilter?.region_ids?.map((i) => i.label).join(", ") || "All"],
            ["Branch:", reportingDataFilter?.branch_ids?.map((i) => i.label).join(", ") || "All"],
            ["From:", reportingDataFilter.from],
            ["To:", reportingDataFilter.to]
        ]);

        // Create worksheet for data
        const dataObj = leadReport;
        const dataArr = [];
        Object.entries(dataObj).map(([key, value]) => {
            dataArr.push([key]);
            value.map((i) => {
                dataArr.push([
                    i.name,
                    parseInt(i.total_reguler),
                    parseInt(i.total_adhoc),
                    parseInt(i.total_leads)
                ]);
            });

            dataArr.push([
                "Total",
                value.reduce((a, b) => a + parseInt(b.total_reguler), 0),
                value.reduce((a, b) => a + parseInt(b.total_adhoc), 0),
                value.reduce((a, b) => a + parseInt(b.total_leads), 0)
            ]);
        });

        utils.sheet_add_json(ws, dataArr, {
            origin: "A8"
        });

        // Header
        utils.sheet_add_aoa(ws, [["Branch", "Reguler", "AdHoc", "Value"]], {
            origin: "A8"
        });

        /* generate XLSX file and send to client */
        const wb = utils.book_new();
        utils.book_append_sheet(wb, ws, "branch_leads_report" + moment().format("YYYYMMDD"));
        writeFile(wb, "branch_leads_report" + moment().format("YYYYMMDD") + ".xlsx");
    };

    return (
        <>
            <div className="pb-4">
                <Button
                    size="default"
                    variant="default"
                    onClick={handleExport}
                >
                    <div className="flex items-center gap-2">
                        <Upload className="w-4 h-4" />
                        <span>Export</span>
                    </div>
                </Button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse rounded-md border border-muted-foreground/50">
                    <thead>
                        <tr>
                            <th
                                className={cx(
                                    "px-3 py-1 font-normal text-start",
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
                                            "border border-muted-foreground/50"
                                        )}
                                    >
                                        {key}
                                    </td>
                                </tr>
                                {value.map((d, i) => (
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
                                ))}
                                <tr>
                                    <td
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
                                        {rupiah(
                                            value.reduce((a, b) => a + parseInt(b.total_reguler), 0)
                                        )}
                                    </td>
                                    <td
                                        className={cx(
                                            "px-3 py-1 font-normal text-end",
                                            "border border-muted-foreground/50"
                                        )}
                                    >
                                        {rupiah(
                                            value.reduce((a, b) => a + parseInt(b.total_adhoc), 0)
                                        )}
                                    </td>
                                    <td
                                        className={cx(
                                            "px-3 py-1 font-normal text-end",
                                            "border border-muted-foreground/50"
                                        )}
                                    >
                                        {rupiah(
                                            value.reduce((a, b) => a + parseInt(b.total_leads), 0)
                                        )}
                                    </td>
                                </tr>
                            </Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};
