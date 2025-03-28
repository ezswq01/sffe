import Datatable from "../enhance-datatables/Datatable";
import moment from "moment";
import { Loader } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Badge } from "../ui/badge";
export const LeadByStatus = ({ status_id }) => {
    const columns = [
        {
            header: "Region",
            accessor: "region_name",
            cell: (row) => {
                const arr = row.region_name.split(", ");
                return (
                    <div>
                        {arr.map((i, index) => (
                            <Badge key={index} className="mr-1" variant="secondary">
                                {i}
                            </Badge>
                        ))}
                    </div>
                )
            }
        },
        {
            header: "Branch",
            accessor: "branch_name",
            cell: (row) => {
                const arr = row.branch_name.split(", ");
                return (
                    <div>
                        {arr.map((i, index) => (
                            <Badge key={index} className="mr-1" variant="secondary">
                                {i}
                            </Badge>
                        ))}
                    </div>
                )
            }
        },
        {
            header: "User",
            accessor: "user_name",
            cell: (row) => {
                const arr = row.user_name.split(", ");
                return (
                    <div>
                        {arr.map((i, index) => (
                            <Badge key={index} className="mr-1" variant="secondary">
                                {i}
                            </Badge>
                        ))}
                    </div>
                )
            }
        },
        {
            header: "Lead Title",
            accessor: "title",
        },
        ...(status_id == 4 ? [{
            header: "Disqualified Reason",
            accessor: "disqualified_reason",
        }] : []),
        {
            header: "Product",
            accessor: "product_name",
        },
        {
            header: "Total Qty",
            accessor: "total_qty",
        },
        {
            header: "Total Value",
            accessor: "total_val",
        },
        {
            header: "Deployment Date",
            accessor: "deployment_date",
        },
        {
            header: "Probability",
            accessor: "probability",
        },
        {
            header: "Sales Budget",
            accessor: "sales_budget",
        },
        {
            header: "Est. Margin Reguler",
            accessor: "product_reg_margin",
        },
        {
            header: "Est. Margin Adhoc",
            accessor: "product_reg_adhoc",
        },
        {
            header: "Segment",
            accessor: "segment_name",
        },
    ]
    const { dashboardDateFilter } = useDataStore();
    const { data } = useFetch({
        url: "/leads/all?" + new URLSearchParams({
            master_lead_status_ids: status_id,
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
        }),
        method: "GET",
        dep: [status_id]
    });
    if (!data) return <Loader className="w-3 h-3 animate-spin" />;

    const formattedData = data.map((row) => {
        const region = {};
        row.user_lead_assigned.forEach((i) => {
            region[i.branch.region.name] = true;
        })
        const branch = {};
        row.user_lead_assigned.forEach((i) => {
            branch[i.branch.name] = true;
        })
        return {
            region_name: Object.keys(region).join(", ") || "-",
            branch_name: Object.keys(branch).join(", ") || "-",
            user_name: row.user_lead_assigned?.map((i) => i.name).join(", ") || "-",
            title: row.title || "-",
            product_name: row.product.name || "-",
            total_qty: (row.lead_service?.product_reg_qty || 0) + (row.lead_service?.product_adhoc_qty || 0),
            total_val: (row.lead_service?.product_reg_val || 0) + (row.lead_service?.product_adhoc_val || 0) || "-",
            deployment_date: row.deployment_date ? moment(row.deployment_date).format("YYYY-MM-DD") : "-",
            probability: row.probability || "-",
            product_reg_margin: row.lead_service?.product_reg_margin || "-",
            product_reg_adhoc: row.lead_service?.product_adhoc_margin || "-",
            segment_name: row.segment?.name || "-",
            disqualified_reason: row.disqualified_reason || "-",
            sales_budget: row.sales_budget || 0,
        }
    });
    return (
        <Datatable data={formattedData} columns={columns} noTruncate/>
    )
};
