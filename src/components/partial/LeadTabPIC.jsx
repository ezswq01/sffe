import {Loader, Plus} from "lucide-react";
import {Textarea} from "../ui/textarea";
import {Button} from "../ui/button";
import {useLoading} from "@/store/global";
import {useLead} from "@/store/lead";
import {useState} from "react";
import {useParams} from "react-router-dom";
import {Separator} from "../ui/separator";
import { Input } from "../ui/input";
import { useDataStore } from "@/store/data";

export const LeadTabPIC = () => {
    const {
        leadShow: lead
    } = useDataStore();
    
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const params = useParams();

    const [data, setData] = useState({
        name: lead.pic.name || "",
        contact: lead.pic.contact || "",
        job_position: lead.pic.job_position || "",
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
                    <h4 className="text-md ">Name</h4>
                    <Input 
                        placeholder="Enter your pic name here" 
                        value={data.name}
                        onChange={(e) => {
                            setData({
                                ...data,
                                name: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Contact</h4>
                    <Input 
                        placeholder="Enter your pic contact here" 
                        value={data.contact}
                        onChange={(e) => {
                            setData({
                                ...data,
                                contact: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Job Position</h4>
                    <Input 
                        placeholder="Enter your job position here" 
                        value={data.job_position}
                        onChange={(e) => {
                            setData({
                                ...data,
                                job_position: e.target.value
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
