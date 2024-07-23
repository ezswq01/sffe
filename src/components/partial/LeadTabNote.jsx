import { Loader, Plus } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useLoading } from "@/store/global";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Separator } from "../ui/separator";
import { fetchApi, is } from "@/helpers/h";
import { useDataStore } from "@/store/data";

export const LeadTabNote =({ lead }) => {
    
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const params = useParams();

    const [
        data, 
        setData
    ] = useState({
        note: lead.note || "",
    });

    const {
        triggerLead,
        setTriggerLead
    } = useDataStore();

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/leads/" + params.id,
            method: "PUT",
            data: {
                title: lead.title,
                category_id: lead.category_id,
                segment_id: lead.segment_id,
                product_id: lead.product_id,
                lead_status_id: lead.master_lead_status_id,
                lead_service_id: lead.lead_service_id,
                note: data.note
            }
        });
        postLoadingUnset();
        if (res) {
            setTriggerLead(!triggerLead);
        }
    };

    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Note</h4>
                    <Textarea 
                        placeholder="Enter your note here" 
                        value={data.note}
                        onChange={(e) => {
                            setData({
                                ...data,
                                note: e.target.value
                            });
                        }}
                    />
                </div>
            </div>
            {
                is('head_of_business_development')                  ||
                is('business_development_and_commercial_director')  ||
                is('admin')                                         ? (
                    <>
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
                    </>
                ) : null 
            }
        </div>
    );
};
