import { Loader, Plus } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useLoading } from "@/store/global";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { fetchApi, is } from "@/helpers/h";
import { useDataStore } from "@/store/data";
import toast from "react-hot-toast";

export const LeadTabAddress = ({ lead }) => {
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const params = useParams();

    const [data, setData] = useState({
        company_name: lead.organisation?.company_name || "",
        job_title: lead.organisation?.job_title || "",
        city: lead.organisation?.city || "",
        state: lead.organisation?.state || "",
        zip_code: lead.organisation?.zip_code || "",
        country: lead.organisation?.country || "",
        website: lead.organisation?.website || "",
        street: lead.organisation?.street || ""
    });

    const {
        triggerLead,
        setTriggerLead
    } = useDataStore();

    const handleSubmit = async () => {
        if (
            !is('admin')                                         &&
            !is('head_of_business_development')                  &&
            !is('business_development_and_commercial_director')
        ) {
            return toast("You are not allowed to perform this action");
        }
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
                lead_organisation_id: lead.lead_organisation_id,
                organisation: {
                    company_name: data.company_name,
                    job_title: data.job_title,
                    city: data.city,
                    state: data.state,
                    zip_code: data.zip_code,
                    country: data.country,
                    website: data.website,
                    street: data.street
                }
            }
        });
        postLoadingUnset();
        if (res) {
            setTriggerLead(!triggerLead);
        }
    };

    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Company Name</h4>
                    <Input 
                        placeholder="Enter your company name here" 
                        value={data.company_name}
                        onChange={(e) => {
                            setData({
                                ...data,
                                company_name: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Job Title</h4>
                    <Input 
                        placeholder="Enter your job title here" 
                        value={data.job_title}
                        onChange={(e) => {
                            setData({
                                ...data,
                                job_title: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">City</h4>
                    <Input 
                        placeholder="Enter your city here" 
                        value={data.city}
                        onChange={(e) => {
                            setData({
                                ...data,
                                city: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">State</h4>
                    <Input 
                        placeholder="Enter your state here"
                        value={data.state}
                        onChange={(e) => {
                            setData({
                                ...data,
                                state: e.target.value
                            });
                        }} 
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Zip Code</h4>
                    <Input 
                        placeholder="Enter your zip code here" 
                        value={data.zip_code}
                        onChange={(e) => {
                            setData({
                                ...data,
                                zip_code: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Country</h4>
                    <Input 
                        placeholder="Enter your country here" 
                        value={data.country}
                        onChange={(e) => {
                            setData({
                                ...data,
                                country: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Website</h4>
                    <Input 
                        placeholder="Enter your website here" 
                        value={data.website}
                        onChange={(e) => {
                            setData({
                                ...data,
                                website: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Street</h4>
                    <Textarea 
                        placeholder="Enter your street here" 
                        value={data.street}
                        onChange={(e) => {
                            setData({
                                ...data,
                                street: e.target.value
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
