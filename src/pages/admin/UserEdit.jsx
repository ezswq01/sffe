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

export function UserEdit() {

    const navigate = useNavigate();
    const params = useParams();
    const breadcrumb = useBreadcrumb((state) => state.userCreate);

    const [
        inputData, 
        setInputData
    ] = useState({
        name: "",
        email: "",
        password: "",
        confirm_password: "",
        role: "",
        is_change_password: false
    });

    const {
        postLoading,
        postLoadingSet,
        postLoadingUnset
    } = useLoading();

    const {
        data,
        setData
    } = useFetch({
        method: "GET",
        url: "/users/" + params.id,
        f: (data) => {
            setInputData({
                ...inputData,
                name: data?.name || "",
                email: data?.email || "",
                role: data?.role || "",
            });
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
            url: "/users/" + params.id,
            method: "PUT",
            data: inputData
        })
        postLoadingUnset();
        if (res?.data?.success) {
            navigate("/admin/user");
        };
    };

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Edit User</CardTitle>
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
                        <div className="flex items-center gap-2 mx-1 md:col-span-2 col-span-1">
                            <Checkbox
                                id="is_change_password"
                                checked={inputData.is_change_password}
                                onCheckedChange={(v) => {
                                    setInputData({
                                        ...inputData,
                                        is_change_password: v
                                    });
                                }}
                            />
                            <Label 
                                htmlFor="is_change_password"
                                className="text-sm"
                            >
                                Change Password?
                            </Label>
                        </div>
                        {inputData.is_change_password && (
                            <>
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
                            </>
                        )}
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
