import { Loader, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { useLoading } from "@/store/global";
import { useState } from "react";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { fetchApi, is } from "@/helpers/h";
import { useDataStore } from "@/store/data";
import { useParams } from "react-router-dom";

export const LeadTabServicePrice =({ lead }) => {

    const params = useParams();
    
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);

    const [data, setData] = useState({
        value_price: lead.value_price || "",
        product_reg_val: lead.service?.product_reg_val || "",
        product_adhoc_val: lead.service?.product_adhoc_val || "",
        product_reg_qty: lead.service?.product_reg_qty || "",
        product_adhoc_qty: lead.service?.product_adhoc_qty || "",
        product_reg_margin: lead.service?.product_reg_margin || "",
        product_adhoc_margin: lead.service?.product_adhoc_margin || "",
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
                value_price: data.value_price,
                service: {
                    product_reg_val: data.product_reg_val,
                    product_adhoc_val: data.product_adhoc_val,
                    product_reg_qty: data.product_reg_qty,
                    product_adhoc_qty: data.product_adhoc_qty,
                    product_reg_margin: data.product_reg_margin,
                    product_adhoc_margin: data.product_adhoc_margin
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
                    <h4 className="text-md ">Reguler Qty</h4>
                    <Input 
                        placeholder="Enter your reguler quantity" 
                        value={data.product_reg_qty}
                        onChange={(e) => {
                            setData({
                                ...data,
                                product_reg_qty: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Adhoc Qty</h4>
                    <Input
                        placeholder="Enter your adhoc quantity"
                        value={data.product_adhoc_qty}
                        onChange={(e) => {
                            setData({
                                ...data,
                                product_adhoc_qty: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Reguler Value</h4>
                    <Input 
                        placeholder="Enter your reguler value" 
                        value={data.product_reg_val}
                        onChange={(e) => {
                            setData({
                                ...data,
                                product_reg_val: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Ad Hoc Value</h4>
                    <Input 
                        placeholder="Enter your adhoc value" 
                        value={data.product_adhoc_val}
                        onChange={(e) => {
                            setData({
                                ...data,
                                product_adhoc_val: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Est. Margin Reguler</h4>
                    <Input 
                        placeholder="Enter your est. margin reguler (%)" 
                        value={data.product_reg_margin}
                        onChange={(e) => {
                            setData({
                                ...data,
                                product_reg_margin: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Est. Margin Adhoc</h4>
                    <Input 
                        placeholder="Enter your est. margin adhoc (%)" 
                        value={data.product_adhoc_margin}
                        onChange={(e) => {
                            setData({
                                ...data,
                                product_adhoc_margin: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Sales Budget</h4>
                    <Input 
                        placeholder="Enter your value price" 
                        value={data.value_price}
                        onChange={(e) => {
                            setData({
                                ...data,
                                value_price: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Potential Value Price</h4>
                    <Input 
                        disabled
                        placeholder="Enter your value price" 
                        value={parseInt(data.product_adhoc_val) + parseInt(data.product_reg_val)}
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
