
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Fragment, useState } from "react";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { toSelect } from "@/lib/utils";
import { useBreadcrumb } from "@/store/breadcrumb";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomSelect } from "@/components/ui/custom-select";
import { Button } from "@/components/ui/button";
import { useLoading } from "@/store/global";
import { useNavigate } from "react-router-dom";
import { useDataStore } from "@/store/data";
import { fetchApi } from "@/helpers/h";
import { CalendarIo } from "@/components/ui/calendar-io";
import moment from "moment";

export function LeadCreate(item) {

    const navigate = useNavigate();
    const breadcrumb = useBreadcrumb((state) => state.leadCreate);

    const { setLead, setTriggerLead, triggerLead } = useDataStore();
    const { postLoading, postLoadingSet, postLoadingUnset } = useLoading();
    const [ inputData, setInputData ] = useState({
        title: "",
        first_name: "",
        last_name: "",
        email: "",
        value_price: "",
        product_id: null,
        segment_id: null,
        assigned_user: null,
        is_published: true,
        lead_status_id: 1,
        company_id: "",
        sub_company_id: "",
        information: {
            sub_client_name: ""
        },
        service: {
            category: "adhoc"
        }
    });

    const { data: company } = useFetch({
        method: "GET",
        url: "/companies/list?",
    });

    const { data: sub_company } = useFetch({
        method: "GET",
        url: "/companies/sub-companies/" + inputData.company_id,
        dep: [inputData.company_id],
        condition: inputData.company_id ? true : false
    });

    const { data: segment } = useFetch({
        method: "GET",
        url: "/segments/list?",
    });

    const { data: category } = useFetch({
        method: "GET",
        url: "/categories/list?",
    });

    const { data: product } = useFetch({
        method: "GET",
        url: "/products/search?",
    });

    const { data: user } = useFetch({
        method: "GET",
        url: "/users/list?",
    });

    const handleChange = (e) => {
        setInputData({
            ...inputData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/leads",
            method: "POST",
            data: {
                ...inputData,
                lead_status_id: 1,
                user_ids: [inputData.user_ids],
                information: {
                    ...inputData.information,
                    expire_date: moment(inputData.information.expire_date).format("YYYY-MM-DD HH:mm:ss")
                }
            }
        })
        postLoadingUnset();
        if (res?.data?.success) {
            setLead(false);
            setTriggerLead(!triggerLead);
            navigate("/admin/lead");
        };
    };

    if (
        !user 
        || !category 
        || !segment 
        || !product
    ) return <Loader className="w-3 h-3 animate-spin" />;

    const leadServiceOptions = [
        {value: "adhoc", label: "Adhoc"},
        {value: "reg", label: "Reguler"},
        {value: "both", label: "Both"},
    ]

    return (
        <div className="max-w-[1200px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Create Lead</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="">Client</Label>
                            <div className="flex flex-col">
                                <CustomSelect
                                    options={toSelect(company)}
                                    isClearable
                                    placeholder="Select client"
                                    menuPlacement="auto"
                                    value={
                                        company ? toSelect(company)?.find((s) => {
                                            return s.value == inputData.company_id
                                        }) : null
                                    }
                                    onChange={(v) => {
                                        setInputData({
                                            ...inputData,
                                            company_id: v?.value,
                                            sub_company_id: ""
                                        });
                                    }}
                                />
                                <span className="text-xs text-muted-foreground">
                                    Can't find your company?<Button
                                        variant="link"
                                        className="text-blue-500 text-xs px-1"
                                        onClick={() => {
                                            navigate("/admin/company/create");
                                        }}
                                    >
                                        Create Company
                                    </Button>
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="">Sub Client</Label>
                            <div className="flex flex-col">
                                <CustomSelect
                                    options={sub_company ? toSelect(sub_company) : []}
                                    isClearable
                                    isDisabled={!inputData.company_id}
                                    placeholder="Select sub client"
                                    menuPlacement="auto"
                                    value={toSelect(sub_company)?.find((s) => {
                                        return s.value == inputData.sub_company_id
                                    }) || null}
                                    onChange={(v) => {
                                        setInputData({
                                            ...inputData,
                                            sub_company_id: v?.value
                                        });
                                    }}
                                />
                                <span className="text-xs text-muted-foreground">
                                    Can't find your sub company?<Button
                                        variant="link"
                                        className="text-blue-500 text-xs px-1"
                                        onClick={() => {
                                            navigate("/admin/sub-company/create");
                                        }}
                                    >
                                        Create Sub Company
                                    </Button>
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label
                                htmlFor="title"
                                className="required"
                            >
                                Lead Title
                            </Label>
                            <Input
                                id="title"
                                name="title"
                                placeholder="Enter lead title"
                                value={inputData.title || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label
                                htmlFor="first_name"
                                className="required"
                            >
                                First Name
                            </Label>
                            <Input
                                id="first_name"
                                name="first_name"
                                placeholder="Enter first name"
                                value={inputData.first_name || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label
                                htmlFor="last_name"
                                className="required"
                            >
                                Last Name
                            </Label>
                            <Input
                                id="last_name"
                                name="last_name"
                                placeholder="Enter last name"
                                value={inputData.last_name || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter email"
                                value={inputData.email || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="">Product</Label>
                            <CustomSelect
                                options={toSelect(product)}
                                isClearable
                                placeholder="Select product"
                                menuPlacement="auto"
                                value={
                                    product ? toSelect(product)?.find((s) => {
                                        return s.value == inputData.product_id
                                    }) : null
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        product_id: v?.value
                                    });
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="">Segment</Label>
                            <CustomSelect
                                options={toSelect(segment)}
                                isClearable
                                placeholder="Select segment"
                                menuPlacement="auto"
                                value={
                                    segment ? toSelect(segment)?.find((s) => {
                                        return s.value == inputData.segment_id
                                    }) : null
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        segment_id: v?.value
                                    });
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="">Category</Label>
                            <CustomSelect
                                options={toSelect(category)}
                                isClearable
                                placeholder="Select category"
                                menuPlacement="auto"
                                value={
                                    category ? toSelect(category)?.find((s) => {
                                        return s.value == inputData.category_id
                                    }) : null
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        category_id: v?.value
                                    });
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="">Account Owners</Label>
                            <CustomSelect
                                options={toSelect(user)}
                                value={toSelect(user)?.find((d) => {
                                    return inputData.user_ids == d.value
                                })}
                                isClearable
                                placeholder="Select users"
                                menuPlacement="bottom"
                                onChange={(v) => {
                                    console.log(v?.value);
                                    setInputData({
                                        ...inputData,
                                        user_ids: v?.value
                                    });
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required" htmlFor="">Service Category</Label>
                            <CustomSelect
                                options={leadServiceOptions}
                                isClearable
                                placeholder="Select Category"
                                menuPlacement="auto"
                                value={
                                    leadServiceOptions ? leadServiceOptions?.find((s) => {
                                        return s.value == inputData.service?.category
                                    }) : null
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        service: {
                                            ...inputData.service,
                                            category: v?.value
                                        }
                                    });
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-4 mx-1">
                            <Label className="required">Expire Date</Label>
                            <CalendarIo
                                selected={inputData?.information?.expire_date}
                                onSelect={(date) => {
                                    setInputData({
                                        ...inputData,
                                        information: {
                                            ...inputData.information,
                                            expire_date: date
                                        }
                                    });
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
            <div>
                <Button
                    className="float-end"
                    variant="default"
                    disabled={postLoading}
                    onClick={handleSubmit}
                >
                    {postLoading ? (
                        <Fragment>
                            <Loader className="w-5 h-5 animate-spin" />
                        </Fragment>
                    ) : (
                        "Save"
                    )}
                </Button>
            </div>
        </div>
    );
}
