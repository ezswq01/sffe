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

export const LeadTabServicePrice =() => {
    const {
        leadShow: lead
    } = useDataStore();
    
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);

    const [data, setData] = useState({
        product_qty: lead.service.product_qty || "",
        product_reg_val: lead.service.product_reg_val || "",
        product_adhoc_val: lead.service.product_adhoc_val || "",
        margin: lead.service.margin || ""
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
                    <h4 className="text-md ">Qty</h4>
                    <Input 
                        placeholder="Enter your quantity" 
                        value={data.product_qty}
                        onChange={(e) => {
                            setData({
                                ...data,
                                product_qty: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Reguler</h4>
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
                    <h4 className="text-md ">Ad Hoc</h4>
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
                    <h4 className="text-md ">Est. Margin</h4>
                    <Input 
                        placeholder="Enter your est. margin (%)" 
                        value={data.margin}
                        onChange={(e) => {
                            setData({
                                ...data,
                                margin: e.target.value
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
