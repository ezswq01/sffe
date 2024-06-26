import {Loader, Plus} from "lucide-react";
import {Textarea} from "../ui/textarea";
import {Button} from "../ui/button";
import {useLoading} from "@/store/global";
import {useLead} from "@/store/lead";
import {useState} from "react";
import {useParams} from "react-router-dom";
import {Separator} from "../ui/separator";
import { Input } from "../ui/input";
import { CalendarIo } from "../ui/calendar-io";

export const LeadTabInformation = () => {
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const updateLead = useLead((state) => state.updateLead);
    const params = useParams();
    const detail = useLead((state) => state.detail);

    const [data, setData] = useState({
        sub_client_name: detail.sub_client_name || "",
        business_line: detail.business_line || "",
        probability: detail.probability || "",
        project_title: detail.project_title || "",
        quotation_number: detail.quotation_number || "",
        deployment_date: detail.deployment_date || "",
        service: detail.service || ""
    });

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await updateLead(params.id, data);
        postLoadingUnset();
    };

    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Sub Client Name</h4>
                    <Input placeholder="Enter your sub client name" />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Business Line</h4>
                    <Input placeholder="Enter your business line" />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Probability</h4>
                    <Input placeholder="Enter your probability (%)" />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Project Title</h4>
                    <Input placeholder="Enter your project title" />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Quotation Number</h4>
                    <Input placeholder="Enter your project title" />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Deployment Date</h4>
                    <CalendarIo
                        selected={data.deployment_date}
                        onSelect={(date) => {
                            setData({
                                ...data,
                                deployment_date: date
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Service</h4>
                    <Input placeholder="Enter your service" />
                </div>
            </div>
            <Separator className="my-4" />
            <div className="flex justify-end">
                <Button
                    className="flex gap-2"
                    onClick={handleSubmit}
                    disabled={postLoading}
                >
                    {postLoading ? (
                        <>
                            <Loader
                                strokeWidth="4"
                                className="animate-spin w-4 h-4"
                            />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Plus
                                strokeWidth="4"
                                className="w-4 h-4"
                            />
                            Save
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
};
