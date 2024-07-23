
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Fragment, useState } from "react";
import { Loader } from "lucide-react";
import { useBreadcrumb } from "@/store/breadcrumb";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useSetting } from "@/store/setting";
import { useF, useFetch } from "@/hooks/useFetch";
import { useLoading } from "@/store/global";
import { InputFile } from "@/components/ui/input-file";
import { useDataStore } from "@/store/data";
import { fetchApi, is } from "@/helpers/h";
import { useAuth } from "@/store/login";
import toast from "react-hot-toast";

export function Setting(item) {
    const breadcrumb = useBreadcrumb((state) => state.setting);
    const update = useSetting((state) => state.update);

    const {
        postLoading,
        postLoadingSet,
        postLoadingUnset
    } = useLoading();

    const {
        postLogout
    } = useAuth();

    const [
        inputData, 
        setInputData
    ] = useState({});

    const {
        data: setting,
        setData: setSetting
    } = useFetch({
        method: "GET",
        url: "/settings",
        f: (d) => {
            setInputData({
                app_name: d.app_name,
                app_logo: d.app_logo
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
        if (!is('admin')) return toast.error("You are not authorized to perform this action");
        postLoadingSet();
        const res = await fetchApi({
            url: "/settings",
            method: "POST",
            contentType: "multipart/form-data",
            data: {
                ...inputData,
                app_logo: typeof inputData.app_logo === 'string' 
                    && inputData.app_logo.search("http") !== -1 
                    ? null 
                    : inputData.app_logo
            }
        });
        postLoadingUnset();
    };

    if (!setting) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            {
                is('admin') && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Details</CardTitle>
                            <CardDescription>* Required</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-5">
                                <div className="grid gap-4 mx-1">
                                    <Label
                                        htmlFor="app_name"
                                        className="required"
                                    >
                                        App Name
                                    </Label>
                                    <Input
                                        id="app_name"
                                        name="app_name"
                                        placeholder="Enter app name"
                                        value={inputData.app_name || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="grid gap-4 mx-1">
                                    <Label htmlFor="app_logo">App Image</Label>
                                    <InputFile
                                        id="app_logo"
                                        name="app_logo"
                                        placeholder="Click to upload file"
                                        required
                                        defaultValue={setting.app_logo || null}
                                        onChange={(e) => {
                                            setInputData({
                                                ...inputData,
                                                app_logo: e.target.files[0]
                                            });
                                        }}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
            }
            <div>
                <Button
                    variant="destructive"
                    onClick={() => {
                        if (!confirm("Are you sure you want to logout?")) return;
                        postLogout();
                    }}
                >
                    Logout
                </Button>
                {
                    is('admin') && (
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
                    )
                }
            </div>
        </div>
    );
}
