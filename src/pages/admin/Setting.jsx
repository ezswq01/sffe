import ReactQuill from "react-quill";

import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {Fragment, useState} from "react";
import {Loader} from "lucide-react";
import {useBreadcrumb} from "@/store/breadcrumb";
import {BreadcrumbIo} from "@/components/ui/breadcrumb-io";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {useNavigate} from "react-router-dom";
import {useSetting} from "@/store/setting";
import {useInitFunction, useFetch} from "@/hooks/useFetch";
import {useLoading} from "@/store/global";
import {InputFile} from "@/components/ui/input-file";

export function Setting(item) {
    const [inputData, setInputData] = useState({});
    const navigate = useNavigate();
    const breadcrumb = useBreadcrumb((state) => state.setting);
    const setting = useSetting((state) => state.data);
    const getSetting = useSetting((state) => state.get);
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const update = useSetting((state) => state.update);

    useFetch({
        fetchFunction: getSetting,
        dep: [],
        additionalParams: {}
    });

    useInitFunction({
        f: () => {
            setInputData({
                app_name: setting.app_name,
                app_logo: setting.app_logo
            });
        },
        dep: []
    })

    const handleChange = (e) => {
        setInputData({
            ...inputData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        postLoadingSet();
        await update(inputData);
        postLoadingUnset();
    };

    if (!setting) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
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
