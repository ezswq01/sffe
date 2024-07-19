import moment from "moment";

import { cx } from "class-variance-authority";
import { useModal } from "@/store/modal";

export const LeadTabLog =({ lead }) => {

    const { open } = useModal();

    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="flex flex-col gap-6">
                <div className="border-l-[1px] border-primary pl-4 relative">
                    {lead.lead_logs.map((log, index) => (
                        <div className="relative" key={index}>
                            <div 
                                className={
                                    cx(
                                        "absolute top-1 -left-5 h-2 bg-primary",
                                        "w-2",
                                        "rounded-full"
                                    )
                                }
                            />
                            <div 
                                
                                className="flex flex-col gap-1 mb-8"
                            >
                                <p className="text-sm text-gray-500">
                                    {moment(log.created_at).format("DD MMM YYYY HH:mm")}
                                </p>
                                <p className="text-sm">{log.message}</p>
                                <p className="text-sm">{log.type}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
