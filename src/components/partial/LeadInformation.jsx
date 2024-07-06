import {useParams} from "react-router-dom";

export function LeadInformation({ lead }) {
    const params = useParams();
    return (
        <div className="flex flex-col gap-2">
            <h4 className="text-md font-bold">Information</h4>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Lead ID</div>
                </div>
                <div className="font-bold text-sm">
                    LEAD-{params.id}
                </div>
            </div>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center">
                    <div className="font-medium text-sm">Created By</div>
                </div>
                <div className="font-bold text-sm capitalize">
                    {lead.user_created_by?.name || "--"}
                </div>
            </div>
        </div>
    );
}
