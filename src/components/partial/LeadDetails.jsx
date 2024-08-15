import moment from "moment";
import {rupiah} from "@/lib/utils";

export function LeadDetails({ lead }) {
    return (
        <div className="flex flex-col gap-2">
            <h4 className="text-md font-bold">Details</h4>
            {/* <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Sales Budget</div>
                </div>
                <div className="font-bold text-sm">{rupiah(lead.sales_budget || 0)}</div>
            </div> */}
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Status</div>
                </div>
                <div className="font-bold text-sm">
                    {lead.master_lead_status?.name || "--"}
                </div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Published on</div>
                </div>
                <div className="font-bold text-sm">
                    {moment(lead.created_at).format("ddd, MMM YYYY")}
                </div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Category</div>
                </div>
                <div className="font-bold text-sm">
                    {lead.category?.name || "--"}
                </div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Win Probability</div>
                </div>
                <div className="font-bold text-sm">
                    {lead.probability || "0"} % 
                </div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Email</div>
                </div>
                <div className="font-bold text-sm">
                    {lead.pic?.email || "--"}
                </div>
            </div>
        </div>
    );
}
