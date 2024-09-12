import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Fragment, useState } from "react";
import { Loader } from "lucide-react";
import { useBreadcrumb } from "@/store/breadcrumb";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLoading } from "@/store/global";
import { useNavigate } from "react-router-dom";
import { fetchApi } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { CustomSelect } from "@/components/ui/custom-select";
import { toSelect } from "@/lib/utils";

export function SubCompanyCreate(item) {

    const navigate = useNavigate();
    const breadcrumb = useBreadcrumb((state) => state.subCompanyCreate);

    const [
        inputData, 
        setInputData
    ] = useState({
        name: "",
        company_id: ""
    });

    const { data: company } = useFetch({
        method: "GET",
        url: "/companies/list?",
    });

    const {
        postLoading,
        postLoadingSet,
        postLoadingUnset
    } = useLoading();

    const handleChange = (e) => {
        setInputData({
            ...inputData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/sub-companies",
            method: "POST",
            data: inputData
        })
        postLoadingUnset();
        if (res?.data?.success) {
            navigate("/admin/sub-company");
        };
    };

    if (!company) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Create Sub Company</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="grid gap-4 mx-1">
                            <Label
                                htmlFor="name"
                                className="required"
                            >
                                Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="Enter name"
                                value={inputData.name || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Company</Label>
                            <CustomSelect
                                options={toSelect(company)}
                                isClearable
                                placeholder="Select company"
                                menuPlacement="auto"
                                value={
                                    company ? toSelect(company)?.find((s) => {
                                        return s.value == inputData.company_id
                                    }) : null
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        company_id: v?.value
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
