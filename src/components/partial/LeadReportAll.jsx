import { LeadReportTableBody } from "@/components/partial/LeadReportTableBody";
import { LeadReportTableHead } from "@/components/partial/LeadReportTableHead";
import { Button } from "@/components/ui/button";
import { is, paramsFilterFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader, Upload } from "lucide-react";
import moment from "moment";
import { utils, writeFile } from "xlsx";

export const LeadReportAll = () => {
    const {product, rt, reportingDataFilter} = useDataStore();

    const {data: leadReport} = useFetch({
        url:
            "/dashboards/leads/reporting?" +
            new URLSearchParams({
                ...paramsFilterFormatter(reportingDataFilter),
                ...(reportingDataFilter.near_expired ? {near_expired: true} : {}),
                ...(reportingDataFilter.with_expired ? {with_expired: true} : {}),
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
            ["Segment:", reportingDataFilter?.segment_ids?.map((i) => i.label).join(", ") || "All"],
            ["Product:", reportingDataFilter?.product_ids?.map((i) => i.label).join(", ") || "All"],
            ["Status:", reportingDataFilter?.master_lead_status_ids?.map((i) => i.label).join(", ") || "All"],
            ["From:", reportingDataFilter.from],
            ["To:", reportingDataFilter.to]
        ]);

        const header1 = [
            [
                "No", 
                "Leads", 
                "Account Owner",
                "Date Input",
                "Qty", 
                ...product.map((i) => "").slice(0, -1),
                "Potential Value", 
                ...product.map((i) => "").slice(0, -1),
                ...product.map((i) => ""),
                "Total Reguler", 
                "Total Ad Hoc", 
                "Total Value", 
                "Deployment Date", 
                "Sales Budget.", 
                "WIN Probability (%)",
                "Est. Margin (%)",
                "Segment",
                "Remark",
            ]
        ];

        utils.sheet_add_json(ws, header1, {
            origin: "A12",
            skipHeader: true
        });

        const header2 = [
            "", 
            "", 
            "", 
            "", 
            ...product.map((i) => ""), 
            "Reguler",
            ...product.map((i) => "").slice(0, -1), 
            "Ad Hoc",
            ...product.map((i) => "").slice(0, -1),
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
        ]

        utils.sheet_add_json(ws, [header2], {
            origin: "A13",
            skipHeader: true
        });

        const header3 = [
            "", 
            "", 
            "", 
            "", 
            ...product.map((i) => i.name), 
            ...product.map((i) => i.name), 
            ...product.map((i) => i.name), 
            "",
            "",
            "",
            "",
            "", 
            "", 
            "",
            "" 
        ]

        utils.sheet_add_json(ws, [header3], {
            origin: "A14",
            skipHeader: true
        });

        var merge = [{
            s: {
                r: 11, 
                c: 0
            },
            e: {
                r: 13,
                c: 0
            }
        },{
            s: {
                r: 11, 
                c: 1
            },
            e: {
                r: 13,
                c: 1
            }
        },{
            s: {
                r: 11, 
                c: 2
            },
            e: {
                r: 13,
                c: 2
            }
        },{
            s: {
                r: 11, 
                c: 3
            },
            e: {
                r: 13,
                c: 3
            }
        },{
            s: {
                r: 11, 
                c: 4
            },
            e: {
                r: 12,
                c: product.length + 3
            }
        },{
            s: {
                r: 11, 
                c: product.length + 4
            },
            e: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1)
            }
        },{
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 1
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 1
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 2
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 2
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 3
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 3
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 4
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 4
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 5
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 5
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 6
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 6
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 7
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 7
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 8
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 8
            }
        }, {
            s: {
                r: 11, 
                c: (product.length + 4) + (product.length * 2 - 1) + 9
            },
            e: {
                r: 13,
                c: (product.length + 4) + (product.length * 2 - 1) + 9
            }
        },{
            s: {
                r: 12,
                c: (product.length + 4)
            },
            e: {
                r: 12,
                c: (product.length + 4) + (product.length - 1)
            }
        },{
            s: {
                r: 12,
                c: (product.length + 4) + (product.length)
            },
            e: {
                r: 12,
                c: (product.length + 4) + (product.length) + (product.length - 1)
            }
        }]

        /* add data */
        const dataObj = leadReport;
        const dataArr = [];
        dataObj.map((i, k) => {
            let est_margin = 0;
            if (i.lead_service?.category === "both") {
               est_margin = (
                  (i.lead_service?.product_reg_margin || 0) 
                  + (i.lead_service?.product_adhoc_margin || 0)
               ) / 2;
            } else {
               est_margin = (i.lead_service?.product_reg_margin || 0) 
                  + (i.lead_service?.product_adhoc_margin || 0);
            }
            dataArr.push([
                k + 1,
                i.title,
                i.user_lead_assigned?.at(0)?.name || "-",
                moment(i.created_at).format("YYYY-MM-DD"),
                ...product.map((j) => i.product_id == j.id ? i.lead_service?.product_reg_qty + i.lead_service?.product_adhoc_qty : "-"),
                ...product.map((j) => i.product_id == j.id ? i.lead_service?.product_reg_val : "-"),
                ...product.map((j) => i.product_id == j.id ? i.lead_service?.product_adhoc_val : "-"),
                i.lead_service?.product_reg_val,
                i.lead_service?.product_adhoc_val,
                parseInt(i.lead_service?.product_adhoc_val) + parseInt(i.lead_service?.product_reg_val),
                i.lead_information?.deployment_date ? moment(i.lead_information?.deployment_date).format("YYYY-MM-DD") : "-",
                i.sales_budget,
                i.probability || 0,
                est_margin || 0,
                i.segment?.name || "-",
                i.note || "-"
            ]);
        });
        dataArr.push([
            "",
            "",
            "",
            "TOTAL",
            ...product.map((j) => 
                dataObj.reduce((acc, cur) => 
                    cur.product_id == j.id ? acc + cur.lead_service?.product_reg_qty + cur.lead_service?.product_adhoc_qty : acc, 0
                )
            ),
            ...product.map((j) => 
                dataObj.reduce((acc, cur) => 
                    cur.product_id == j.id ? acc + cur.lead_service?.product_reg_val : acc, 0
                )
            ),
            ...product.map((j) => 
                dataObj.reduce((acc, cur) => 
                    cur.product_id == j.id ? acc + cur.lead_service?.product_adhoc_val : acc, 0
                )
            ),
            dataObj.reduce((acc, cur) => acc + cur.lead_service?.product_reg_val, 0),
            dataObj.reduce((acc, cur) => acc + cur.lead_service?.product_adhoc_val, 0),
            dataObj.reduce((acc, cur) => acc + parseInt(cur.lead_service?.product_adhoc_val) + parseInt(cur.lead_service?.product_reg_val), 0),
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
        ])

        utils.sheet_add_json(ws, dataArr, {
            origin: "A15",
            skipHeader: true
        });

        /* add merges */
        if (!ws["!merges"]) ws["!merges"] = [];
        merge.forEach((m) => ws["!merges"].push(m));

        /* generate workbook */
        var wb = utils.book_new();
        utils.book_append_sheet(wb, ws, "Sheet 1");

        /* generate file and download */
        const wbout = writeFile(wb, "leads_detail_" + moment().format("YYYYMMDD") + ".xlsx", {
            bookType: "xlsx", bookSST: false, type: "array"
        });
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
                    <LeadReportTableHead products={product} />
                    <LeadReportTableBody data={leadReport} products={product} />
                </table>
            </div>
        </>
    );
};
