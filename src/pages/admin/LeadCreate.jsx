import ReactQuill from "react-quill";

import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {Fragment, useState} from "react";
import {useUser} from "@/store/user";
import {useFetch} from "@/hooks/useFetch";
import {Loader} from "lucide-react";
import {toSelect} from "@/lib/utils";
import {useBreadcrumb} from "@/store/breadcrumb";
import {BreadcrumbIo} from "@/components/ui/breadcrumb-io";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {CustomSelect} from "@/components/ui/custom-select";
import {Switch} from "@/components/ui/switch";
import {Separator} from "@/components/ui/separator";
import {CalendarIo} from "@/components/ui/calendar-io";
import {useContentType} from "@/store/content-type";
import {Button} from "@/components/ui/button";
import {useLoading} from "@/store/global";
import {useLead} from "@/store/lead";
import {useNavigate} from "react-router-dom";
import { useProduct } from "@/store/product";
import { useSegment } from "@/store/segment";

export function LeadCreate(item) {
    const [inputData, setInputData] = useState({});
    const navigate = useNavigate();
    const breadcrumb = useBreadcrumb((state) => state.leadCreate);
    const user = useUser((state) => state.data);
    const getUser = useUser((state) => state.get);
    const contentType = useContentType((state) => state.data);
    const getContentType = useContentType((state) => state.get);
    const product = useProduct((state) => state.data);
    const getProduct = useProduct((state) => state.get);
    const segment = useSegment(state=>state.data);
    const getSegment = useSegment(state=>state.get);

    useFetch({
        fetchFunction: getUser,
        dep: [],
    });
    useFetch({
        fetchFunction: getContentType,
        dep: [],
    });
    useFetch({
        fetchFunction: getProduct,
        dep: [],
    });
    useFetch({
        fetchFunction: getSegment,
        dep: [],
    });

    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const store = useLead((state) => state.store);

    const handleChange = (e) => {
        setInputData({
            ...inputData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await store(inputData);
        postLoadingUnset();
        if (res) return navigate("/admin/lead");
    };

    if (!user || !contentType || !product || !segment) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Create Lead</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-5">
                        <div className="grid gap-4 mx-1">
                            <Label
                                htmlFor="name"
                                className="required"
                            >
                                Lead Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="Enter lead name"
                                value={inputData.name || ""}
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
                            <Label htmlFor="telephone">Telephone</Label>
                            <Input
                                id="telephone"
                                name="telephone"
                                placeholder="Enter telephone"
                                value={inputData.telephone || ""}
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
                            <Label htmlFor="service_price">Service Price (Rp)</Label>
                            <Input
                                id="service_price"
                                name="service_price"
                                type="number"
                                placeholder="Enter Service Price"
                                value={inputData.service_price || ""}
                                onChange={handleChange}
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
                                onChange={(value) => {
                                    setInputData({
                                        ...inputData,
                                        assigned_user: value
                                    });
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Details</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <ReactQuill
                        theme="snow"
                        value={inputData.detail_text}
                        onChange={(value) => {
                            setInputData({
                                ...inputData,
                                detail_text: value
                            });
                        }}
                    />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>More Details</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-5">
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="total_budget">Total Budget</Label>
                            <Input
                                id="total_budget"
                                name="total_budget"
                                type="number"
                                placeholder="Enter total budget"
                                value={inputData.total_budget || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="target_date">Target Date</Label>
                            <CalendarIo
                                selected={inputData.target_date}
                                onSelect={(date) => {
                                    setInputData({
                                        ...inputData,
                                        target_date: date
                                    });
                                }}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Content Type</Label>
                            <CustomSelect
                                options={toSelect(contentType)}
                                value={inputData.content_type}
                                isClearable
                                placeholder="Select content type"
                                menuPlacement="auto"
                                onChange={(value) => {
                                    setInputData({
                                        ...inputData,
                                        content_type: value
                                    });
                                }}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Product</Label>
                            <CustomSelect
                                options={toSelect(product)}
                                value={inputData.product_id}
                                isClearable
                                placeholder="Select product"
                                menuPlacement="auto"
                                onChange={(value) => {
                                    setInputData({
                                        ...inputData,
                                        product_id: value
                                    });
                                }}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Segment</Label>
                            <CustomSelect
                                options={toSelect(segment)}
                                value={inputData.product_id}
                                isClearable
                                placeholder="Select segment"
                                menuPlacement="auto"
                                onChange={(value) => {
                                    setInputData({
                                        ...inputData,
                                        segment_id: value
                                    });
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Address & Organisation Details</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-5">
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="company_name">Company Name</Label>
                            <Input
                                id="company_name"
                                name="company_name"
                                type="text"
                                placeholder="Enter company name"
                                value={inputData.company_name || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="street">Street</Label>
                            <Input
                                id="street"
                                name="street"
                                type="text"
                                placeholder="Enter street"
                                value={inputData.street || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="city">City</Label>
                            <Input
                                id="city"
                                name="city"
                                type="text"
                                placeholder="Enter city"
                                value={inputData.city || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="state">State</Label>
                            <Input
                                id="state"
                                name="state"
                                type="text"
                                placeholder="Enter state"
                                value={inputData.state || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="zip_code">Zip Code</Label>
                            <Input
                                id="zip_code"
                                name="zip_code"
                                type="text"
                                placeholder="Enter zip code"
                                value={inputData.zip_code || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="country">Country</Label>
                            <Input
                                id="country"
                                name="country"
                                type="text"
                                placeholder="Enter country"
                                value={inputData.country || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="website">Website</Label>
                            <Input
                                id="website"
                                name="website"
                                type="text"
                                placeholder="Enter website"
                                value={inputData.website || ""}
                                onChange={handleChange}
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
                            <Loader className="w-3 h-3 animate-spin" />
                        </Fragment>
                    ) : (
                        "Save"
                    )}
                </Button>
            </div>
        </div>
    );
}
