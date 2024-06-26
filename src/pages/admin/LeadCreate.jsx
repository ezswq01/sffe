
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Fragment, useState } from "react";
import { useUser } from "@/store/user";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { toSelect } from "@/lib/utils";
import { useBreadcrumb } from "@/store/breadcrumb";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CustomSelect } from "@/components/ui/custom-select";
import { useContentType } from "@/store/content-type";
import { Button } from "@/components/ui/button";
import { useLoading } from "@/store/global";
import { useLead } from "@/store/lead";
import { useNavigate } from "react-router-dom";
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
