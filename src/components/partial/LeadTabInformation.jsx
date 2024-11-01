import { Loader, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { useLoading } from "@/store/global";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { CalendarIo } from "../ui/calendar-io";
import { fetchApi, is } from "@/helpers/h";
import moment from "moment";
import { useDataStore } from "@/store/data";
import { CustomSelect } from "../ui/custom-select";
import { useFetch } from "@/hooks/useFetch";
import { toSelect } from "@/lib/utils";

export const LeadTabInformation = ({ lead }) => {
    
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const params = useParams();

    const [
        data, 
        setData
    ] = useState({
        title: lead.title || "",
        first_name: lead.first_name || "",
        last_name: lead.last_name || "",
        email: lead.email || "",
        sub_client_name: lead.information?.sub_client_name || "",
        business_line: lead.information?.business_line || "",
        project_title: lead.information?.project_title || "",
        quotation_number: lead.information?.quotation_number || "",
        deployment_date: lead.information?.deployment_date || "",
        product_id: lead.product_id || "",
        company_id: lead.company_id || "",
        sub_company_id: lead.sub_company_id || "",
        segment_id: lead.segment_id || "",
        target_deployment_quantity: lead.information?.target_deployment_quantity,
        actual_deployment_quantity: lead.information?.actual_deployment_quantity,
        unit_deployment_quantity: lead.information?.unit_deployment_quantity,
        expire_date: lead?.information?.expire_date || ""
    });

    const {
        triggerLead,
        setTriggerLead
    } = useDataStore();

    const {data: segment, setData: setSegment} = useFetch({
        method: "GET",
        url: "/segments/list?",
    });

    const {data: product, setData: setProduct} = useFetch({
        method: "GET",
        url: "/products/search?",
    });

    const {data: company, setData: setCompany} = useFetch({
        method: "GET",
        url: "/companies/list?",
    });

    const { data: sub_company } = useFetch({
        method: "GET",
        url: "/companies/sub-companies/" + data.company_id,
        dep: [data.company_id],
        condition: data.company_id ? true : false
    });

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
                url: "/leads/" + params.id,
                method: "PUT",
                data: {
                title: data.title,
                first_name: data.first_name,
                last_name: data.last_name,
                email: data.email,
                category_id: lead.category_id,
                segment_id: data.segment_id,
                product_id: data.product_id,
                company_id: data.company_id,
                sub_company_id: data.sub_company_id,
                lead_status_id: lead.master_lead_status_id,
                lead_information_id: lead.lead_information_id,
                information: {
                    sub_client_name: data.sub_client_name,
                    business_line: data.business_line,
                    project_title: data.project_title,
                    quotation_number: data.quotation_number,
                    deployment_date: data.deployment_date ? moment(data.deployment_date).format("YYYY-MM-DD HH:mm:ss") : null,
                    expire_date: data.expire_date ? moment(data.expire_date).format("YYYY-MM-DD HH:mm:ss") : null,
                    target_deployment_quantity: data.target_deployment_quantity,
                    actual_deployment_quantity: data.actual_deployment_quantity,
                    unit_deployment_quantity: data.unit_deployment_quantity,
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
                    <h4 className="text-md ">Lead Title</h4>
                    <Input 
                        placeholder="Enter your lead title" 
                        value={data.title}
                        onChange={(e) => {
                            setData({
                                ...data,
                                title: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">First Name</h4>
                    <Input 
                        placeholder="Enter your first name"
                        value={data.first_name}
                        onChange={(e) => {
                            setData({
                                ...data,
                                first_name: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Last Name</h4>
                    <Input 
                        placeholder="Enter your last name"
                        value={data.last_name}
                        onChange={(e) => {
                            setData({
                                ...data,
                                last_name: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Email</h4>
                    <Input 
                        placeholder="Enter your email"
                        value={data.email}
                        onChange={(e) => {
                            setData({
                                ...data,
                                email: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="grid gap-4 mx-1">
                    <h4 className="text-md">Client</h4>
                    <CustomSelect
                        options={toSelect(company)}
                        isClearable
                        placeholder="Select client"
                        menuPlacement="auto"
                        value={
                            company ? toSelect(company)?.find((s) => {
                                return s.value == data.company_id
                            }) : null
                        }
                        onChange={(v) => {
                            setData({
                                ...data,
                                company_id: v?.value
                            });
                        }}
                    />
                </div>
                <div className="grid gap-4 mx-1">
                    <h4 className="text-md">Sub Client</h4>
                    <CustomSelect
                        options={sub_company ? toSelect(sub_company) : []}
                        isClearable
                        isDisabled={!data.company_id}
                        placeholder="Select sub client"
                        menuPlacement="auto"
                        value={toSelect(sub_company)?.find((s) => {
                            return s.value == data.sub_company_id
                        }) || null}
                        onChange={(v) => {
                            setData({
                                ...data,
                                sub_company_id: v?.value
                            });
                        }}
                    />
                </div>
                <div className="grid gap-4 mx-1">
                    <h4 className="text-md">Product</h4>
                    <CustomSelect
                        options={toSelect(product)}
                        isClearable
                        placeholder="Select product"
                        menuPlacement="auto"
                        value={
                            product ? toSelect(product)?.find((s) => {
                                return s.value == data.product_id
                            }) : null
                        }
                        onChange={(v) => {
                            setData({
                                ...data,
                                product_id: v?.value
                            });
                        }}
                    />
                </div>
                <div className="grid gap-4 mx-1">
                    <h4 className="text-md">Segment</h4>
                    <CustomSelect
                        options={toSelect(segment)}
                        isClearable
                        placeholder="Select segment"
                        menuPlacement="auto"
                        value={
                            segment ? toSelect(segment)?.find((s) => {
                                return s.value == data.segment_id
                            }) : null
                        }
                        onChange={(v) => {
                            setData({
                                ...data,
                                segment_id: v?.value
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
                        placeholder="Enter your quotation number" 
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
                    <h4 className="text-md ">Target Deployment Quantity</h4>
                    <Input 
                        placeholder="Enter your deployment quantity" 
                        type="number"
                        value={data.target_deployment_quantity}
                        onChange={(e) => {
                            setData({
                                ...data,
                                target_deployment_quantity: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Actual Deployment Quantity</h4>
                    <Input 
                        placeholder="Enter your actual deployment quantity" 
                        type="number"
                        value={data.actual_deployment_quantity}
                        onChange={(e) => {
                            setData({
                                ...data,
                                actual_deployment_quantity: e.target.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Unit Deployment Quantity</h4>
                    <Input 
                        placeholder="Enter your unit deployment quantity" 
                        value={data.unit_deployment_quantity}
                        onChange={(e) => {
                            setData({
                                ...data,
                                unit_deployment_quantity: e.target.value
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
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Expire Date</h4>
                    <CalendarIo
                        selected={data.expire_date}
                        onSelect={(date) => {
                            setData({
                                ...data,
                                expire_date: date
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
