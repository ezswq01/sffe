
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
import { Checkbox } from "@/components/ui/checkbox";
import { cx } from "class-variance-authority";

export function LeadCreate(item) {

    const navigate = useNavigate();
    const breadcrumb = useBreadcrumb((state) => state.leadCreate);

    const [
        inputData, 
        setInputData
    ] = useState({
        title: "",
        first_name: "",
        last_name: "",
        email: "",
        value_price: "",
        product_id: null,
        segment_id: null,
        assigned_user: null,
        is_published: false,
        lead_status_id: 1
    });

    const {
        user,
        setUser,
        setLead,
        setTriggerLead,
        triggerLead,
        segment,
        setSegment,
        product,
        setProduct,
        category,
        setCategory
    } = useDataStore();

    const {
        postLoading,
        postLoadingSet,
        postLoadingUnset
    } = useLoading();

    useFetch({
        method: "GET",
        url: "/users/list?",
        condition: !user,
        f: (d) => {
            if (!user) {
                setUser(d);
            }
        }
    });

    useFetch({
        method: "GET",
        url: "/segments/list?",
        condition: !segment,
        f: (d) => {
            if (!segment) {
                setSegment(d);
            }
        }
    });

    useFetch({
        method: "GET",
        url: "/categories/list?",
        condition: !category,
        f: (d) => {
            if (!category) {
                setCategory(d);
            }
        }
    });

    useFetch({
        method: "GET",
        url: "/products/search?",
        condition: !product,
        f: (d) => {
            if (!product) {
                setProduct(d);
            }
        }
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
                lead_status_id: 1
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

    return (
        <div className="max-w-[1200px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Create Lead</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="grid gap-4 mx-1">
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
                        <div className="grid gap-4 mx-1">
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
                        <div className="grid gap-4 mx-1">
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
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter email"
                                value={inputData.email || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label
                                htmlFor="value_price"
                            >
                                Potential Value
                            </Label>
                            <Input
                                id="value_price"
                                name="value_price"
                                placeholder="Enter potential value"
                                value={inputData.value_price || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Product</Label>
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
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Segment</Label>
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
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Category</Label>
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
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Assigned Users</Label>
                            <CustomSelect
                                options={toSelect(user)}
                                value={inputData.assigned_user}
                                isClearable
                                isMulti
                                placeholder="Select user"
                                menuPlacement="auto"
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        assigned_user: v
                                    });
                                }}
                            />
                        </div>
                        <div className="flex items-center gap-2 mx-1 md:col-span-2 col-span-1">
                            <Checkbox
                                id="is_published"
                                checked={inputData.is_published}
                                onCheckedChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        is_published: v
                                    });
                                }}
                            />
                            <Label 
                                htmlFor="is_published"
                                className={cx(
                                    "text-sm",
                                )}
                            >
                                Is Published
                            </Label>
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
