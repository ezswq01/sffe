import moment from "moment";
import {rupiah} from "@/lib/utils";

export function LeadDetails() {
    return (
        <div className="flex flex-col gap-2">
            <h4 className="text-md font-bold">Details</h4>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Value</div>
                </div>
                <div className="font-bold text-sm">{rupiah(Math.floor(Math.random() * 8000000))}</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Status</div>
                </div>
                <div className="font-bold text-sm">New</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Published on</div>
                </div>
                <div className="font-bold text-sm">{moment().format("ddd, MMM YYYY")}</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Category</div>
                </div>
                <div className="font-bold text-sm">Mining</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Contacted</div>
                </div>
                <div className="font-bold text-sm">--</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Telephone</div>
                </div>
                <div className="font-bold text-sm">--</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Email</div>
                </div>
                <div className="font-bold text-sm">--</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Source</div>
                </div>
                <div className="font-bold text-sm">--</div>
            </div>
        </div>
    );
}
