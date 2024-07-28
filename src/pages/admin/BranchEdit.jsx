import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Fragment, useState } from "react";
import { Loader } from "lucide-react";
import { useBreadcrumb } from "@/store/breadcrumb";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLoading } from "@/store/global";
import { useNavigate, useParams } from "react-router-dom";
import { fetchApi, roleOption } from "@/helpers/h";
import { CustomSelect } from "@/components/ui/custom-select";
import { useFetch } from "@/hooks/useFetch";
import { Checkbox } from "@/components/ui/checkbox";
import { cx } from "class-variance-authority";
import { useDataStore } from "@/store/data";
import { toSelect } from "@/lib/utils";

export function BranchEdit() {

    const navigate = useNavigate();
    const params = useParams();
    const breadcrumb = useBreadcrumb((state) => state.branchCreate);

    const [
        inputData, 
        setInputData
    ] = useState({
        name: "",
    });

    const {
        postLoading,
        postLoadingSet,
        postLoadingUnset
    } = useLoading();

    const {
        branch,
        setBranch
    } = useDataStore();

    useFetch({
        method: "GET",
        url: "/branches/list?",
        condition: !branch,
        f: (d) => {
            if (!branch) {
                setBranch(d);
            }
        }
    });

    const {
        data,
        setData
    } = useFetch({
        method: "GET",
        url: "/branches/" + params.id,
        f: (data) => {
            setInputData({
                ...inputData,
                name: data?.name || "",
            });
        }
    });

    const { data: region } = useFetch({
        method: "GET",
        url: "/regions/list?",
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
            url: "/branches/" + params.id,
            method: "PUT",
            data: inputData
        })
        postLoadingUnset();
        if (res?.data?.success) {
            navigate("/admin/branch");
        };
    };

    if (!branch || !data || !region) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Edit Branch</CardTitle>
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
                            <Label htmlFor="">Region</Label>
                            <CustomSelect
                                options={toSelect(region)}
                                isClearable
                                placeholder="Select region"
                                menuPlacement="auto"
                                value={
                                    region ? toSelect(region)?.find((s) => {
                                        return s.value == inputData.region_id
                                    }) : null
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        region_id: v?.value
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
