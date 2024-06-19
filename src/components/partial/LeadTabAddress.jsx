import {Loader, Plus} from "lucide-react";
import {Textarea} from "../ui/textarea";
import {Button} from "../ui/button";
import {useLoading} from "@/store/global";
import {useLead} from "@/store/lead";
import {useState} from "react";
import {useParams} from "react-router-dom";
import {Separator} from "../ui/separator";
import { Input } from "../ui/input";

export const LeadTabAddress = () => {
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const updateLead = useLead((state) => state.updateLead);
    const params = useParams();
    const detail = useLead((state) => state.detail);

    const [data, setData] = useState({
        company_name: detail.company_name || "",
        job_title: detail.job_title || "",
        city: detail.city || "",
        state: detail.state || "",
        zip_code: detail.zip_code || "",
        country: detail.country || "",
        website: detail.website || "",
        street: detail.street || ""
    });

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await updateLead(params.id, data);
        postLoadingUnset();
    };

    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="flex flex-col gap-1">
                <h5 className="text-2xl font-bold">Mobile Development</h5>
            </div>
            <Separator className="my-4" />
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">Company Name</h4>
                    <Input placeholder="Enter your company name here" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">Job Title</h4>
                    <Input placeholder="Enter your job title here" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">City</h4>
                    <Input placeholder="Enter your city here" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">State</h4>
                    <Input placeholder="Enter your state here" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">Zip Code</h4>
                    <Input placeholder="Enter your zip code here" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">Country</h4>
                    <Input placeholder="Enter your country here" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">Website</h4>
                    <Input placeholder="Enter your website here" />
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-md font-medium">Street</h4>
                    <Textarea placeholder="Enter your street here" />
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
