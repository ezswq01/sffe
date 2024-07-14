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
import { fetchApi, roleOption } from "@/helpers/h";
import { CustomSelect } from "@/components/ui/custom-select";
import { useDataStore } from "@/store/data";
import { toSelect } from "@/lib/utils";
import { useFetch } from "@/hooks/useFetch";

export function UserCreate(item) {

    const navigate = useNavigate();
    const breadcrumb = useBreadcrumb((state) => state.userCreate);

    const {
        branch,
        setBranch
    } = useDataStore();

    const [
        inputData, 
        setInputData
    ] = useState({
        name: "",
        email: "",
        password: "",
        confirm_password: "",
        role: "",
        branch_id: ""
    });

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
            url: "/users",
            method: "POST",
            data: inputData
        })
        postLoadingUnset();
        if (res?.data?.success) {
            navigate("/admin/user");
        };
    };

    if (!branch) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Create User</CardTitle>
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
                            <Label htmlFor="email" className="required">Email</Label>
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
                            <Label htmlFor="password" className="required">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter password"
                                value={inputData.password || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="confirm_password" className="required">Confirm Password</Label>
                            <Input
                                id="confirm_password"
                                name="confirm_password"
                                type="password"
                                placeholder="Enter confirm password"
                                value={inputData.confirm_password || ""}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="" className="required">Role</Label>
                            <CustomSelect
                                options={roleOption()}
                                isClearable
                                placeholder="Select role"
                                menuPlacement="auto"
                                value={
                                    roleOption().find((s) => {
                                        return s.value == inputData.role
                                    })
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        role: v?.value
                                    });
                                }}
                            />
                        </div>
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="">Branch</Label>
                            <CustomSelect
                                options={toSelect(branch)}
                                isClearable
                                placeholder="Select branch"
                                menuPlacement="auto"
                                value={
                                    branch ? toSelect(branch)?.find((s) => {
                                        return s.value == inputData.branch_id
                                    }) : null
                                }
                                onChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        branch_id: v?.value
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
