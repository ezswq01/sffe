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
import { useDataStore } from "@/store/data";

export const LeadTabInformation = () => {
    const {
        leadShow: lead
    } = useDataStore();
    
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const params = useParams();

    const [
        data, 
        setData
    ] = useState({
        sub_client_name: lead.information.sub_client_name || "",
        business_line: lead.information.business_line || "",
        probability: lead.information.probability || "",
        project_title: lead.information.project_title || "",
        quotation_number: lead.information.quotation_number || "",
        deployment_date: lead.information.deployment_date || ""
    });

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await updateLead(params.id, data);
        postLoadingUnset();
    };

    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Sub Client Name</h4>
                    <Input 
                        placeholder="Enter your sub client name" 
                        value={data.sub_client_name}
                        onChange={(e) => {
                            setData({
                                ...data,
                                sub_client_name: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Business Line</h4>
                    <Input 
                        placeholder="Enter your business line" 
                        value={data.business_line}
                        onChange={(e) => {
                            setData({
                                ...data,
                                business_line: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Probability</h4>
                    <Input 
                        placeholder="Enter your probability (%)" 
                        value={data.probability}
                        onChange={(e) => {
                            setData({
                                ...data,
                                probability: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Project Title</h4>
                    <Input 
                        placeholder="Enter your project title" 
                        value={data.project_title}
                        onChange={(e) => {
                            setData({
                                ...data,
                                project_title: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Quotation Number</h4>
                    <Input 
                        placeholder="Enter your project title" 
                        value={data.quotation_number}
                        onChange={(e) => {
                            setData({
                                ...data,
                                quotation_number: e.target.value
                            });
                        }}
                    />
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
            </div>
            <Separator className="my-6" />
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
