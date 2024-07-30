import Datatable from "../enhance-datatables/Datatable";
import { Loader } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import moment from "moment";
import { nFormatter } from "@/helpers/h";
import { useDataStore } from "@/store/data";


const columns = [
    {
        header: "Title",
        accessor: "title",
        cell: (row) => {
            return row["title"];
        }
    },
    {
        header: "Reg Value",
        accessor: "product_reg_val",
        cell: (row) => {
            return nFormatter(row["product_reg_val"], 2);
        }
    },
    {
        header: "Adhoc Value",
        accessor: "product_adhoc_val",
        cell: (row) => {
            return nFormatter(row["product_adhoc_val"], 2);
        }
    },
    {
        header: "Reg Qty",
        accessor: "product_reg_qty",
        cell: (row) => {
            return row["product_reg_qty"];
        }
    },
    {
        header: "Adhoc Qty",
        accessor: "product_adhoc_qty",
        cell: (row) => {
            return row["product_adhoc_qty"];
        }
    },
    {
        header: "Reg Margin",
        accessor: "product_reg_margin",
        cell: (row) => {
            return row["product_reg_margin"];
        }
    },
    {
        header: "Adhoc Margin",
        accessor: "product_adhoc_margin",
        cell: (row) => {
            return row["product_adhoc_margin"];
        }
    },
    {
        header: "Created At",
        accessor: "created_at",
        cell: (row) => {
            return moment(row["created_at"]).format("YYYY MMM DD");
        }
    },
]
export const LeadByWeek = ({ start, end }) => {
    const { dashboardDateFilter } = useDataStore();

    const { data } = useFetch({
        url: "/leads/all?" + new URLSearchParams({
            start: start,
            end: end,
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
        }),
        method: "GET",
        dep: [start, end]
    });
    if (!data) return <Loader className="w-3 h-3 animate-spin" />;

    const formattedData = data.map((row) => {
        return {
            product_reg_val: row.lead_service?.product_reg_val,
            product_adhoc_val: row.lead_service?.product_adhoc_val,
            product_reg_qty: row.lead_service?.product_reg_qty,
            product_adhoc_qty: row.lead_service?.product_adhoc_qty,
            product_reg_margin: row.lead_service?.product_reg_margin,
            product_adhoc_margin: row.lead_service?.product_adhoc_margin,
            created_at: row.created_at,
            title: row.title,
        }
    });
    return (
        <Datatable data={formattedData} columns={columns} />
    )
};
