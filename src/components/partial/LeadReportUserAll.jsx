import { Button } from "@/components/ui/button";
import { paramsFilterFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { rupiah } from "@/lib/utils";
import { useDataStore } from "@/store/data";
import { cx } from "class-variance-authority";
import { Loader, Upload } from "lucide-react";
import moment from "moment";
import { utils, writeFile } from "xlsx";

export const LeadReportUserAll = () => {
    const {product, rt, reportingDataFilter} = useDataStore();

    const {data: leadReport} = useFetch({
        url:
            "/dashboards/leads/reporting/users-all?" +
            new URLSearchParams({
                ...paramsFilterFormatter(reportingDataFilter),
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
            ["Report Name:", "User Leads Report"],
            ["Region:", reportingDataFilter?.region_ids?.map((i) => i.label).join(", ") || "All"],
            ["Branch:", reportingDataFilter?.branch_ids?.map((i) => i.label).join(", ") || "All"],
            ["Segment:", reportingDataFilter?.segment_ids?.map((i) => i.label).join(", ") || "All"],
            ["Product:", reportingDataFilter?.product_ids?.map((i) => i.label).join(", ") || "All"],
            ["Status:", reportingDataFilter?.master_lead_status_ids?.map((i) => i.label).join(", ") || "All"],
            ["From:", reportingDataFilter.from],
            ["To:", reportingDataFilter.to]
        ]);

        // Create worksheet for data
        const dataObj = leadReport;
        const dataArr = [];
        dataObj.map((i) => {
            dataArr.push({
                "Region": i.region_name,
                "Branch": i.branch_name,
                "User": i.name,
                "Reguler": parseInt(i.total_reguler),
                "AdHoc": parseInt(i.total_adhoc),
                "Total Value": parseInt(i.total_value),
                "Sales Budget": parseInt(i.value_price),
                "% Achievement": (i.total_leads_with_master_lead_id_5 / i.total_leads) * 100
            });
        });

        dataArr.push({
            "Region": "",
            "Branch": "",
            "User": "Total",
            "Reguler": leadReport.reduce((acc, d) => acc + parseInt(d.total_reguler), 0),
            "AdHoc": leadReport.reduce((acc, d) => acc + parseInt(d.total_adhoc), 0),
            "Total Value": leadReport.reduce((acc, d) => acc + parseInt(d.total_value), 0),
            "Sales Budget": leadReport.reduce((acc, d) => acc + parseInt(d.value_price), 0),
            "% Achievement":
                (leadReport.reduce(
                    (acc, d) => acc + parseInt(d.total_leads_with_master_lead_id_5),
                    0
                ) /
                leadReport.reduce(
                    (acc, d) => acc + parseInt(d.total_leads), 0
                )) * 100
        });

        utils.sheet_add_json(ws, dataArr, {
            origin: "A12"
        });

        /* generate XLSX file and send to client */
        const wb = utils.book_new();
        utils.book_append_sheet(wb, ws, "Sheet 1");
        writeFile(wb, "user_leads_report_" + moment().format("YYYYMMDD") + ".xlsx");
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
                                Region
                            </th>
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
                                    "px-3 py-1 font-normal text-start",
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
                            {/* <th
                                className={cx(
                                    "px-3 py-1 font-normal text-end",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                Sales Budget
                            </th> */}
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
                                        "px-3 py-1 font-normal",
                                        "border border-muted-foreground/50"
                                    )}
                                >
                                    {d.branch_name}
                                </td>
                                <td
                                    className={cx(
                                        "px-3 py-1 font-normal",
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
                                {/* <td
                                    className={cx(
                                        "px-3 py-1 font-normal text-end",
                                        "border border-muted-foreground/50"
                                    )}
                                >
                                    {rupiah(d.value_price)}
                                </td> */}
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
                                {rupiah(
                                    leadReport.reduce(
                                        (acc, d) => acc + parseInt(d.total_reguler),
                                        0
                                    )
                                )}
                            </td>
                            <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                {rupiah(
                                    leadReport.reduce((acc, d) => acc + parseInt(d.total_adhoc), 0)
                                )}
                            </td>
                            <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                {rupiah(
                                    leadReport.reduce((acc, d) => acc + parseInt(d.total_value), 0)
                                )}
                            </td>
                            {/* <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                {rupiah(
                                    leadReport.reduce((acc, d) => acc + parseInt(d.value_price), 0)
                                )}
                            </td> */}
                            <td
                                className={cx(
                                    "px-3 py-1 font-normal text-end",
                                    "border border-muted-foreground/50"
                                )}
                            >
                                {(
                                    (leadReport.reduce(
                                        (acc, d) =>
                                            acc + parseInt(d.total_leads_with_master_lead_id_5),
                                        0
                                    ) /
                                        leadReport.reduce(
                                            (acc, d) => acc + parseInt(d.total_leads),
                                            0
                                        )) *
                                    100
                                ).toFixed(2)}
                                %
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
};
