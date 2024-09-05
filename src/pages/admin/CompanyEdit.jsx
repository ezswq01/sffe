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
import { fetchApi } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";

export function CompanyEdit() {

    const navigate = useNavigate();
    const params = useParams();
    const breadcrumb = useBreadcrumb((state) => state.companyCreate);
    const { postLoading, postLoadingSet, postLoadingUnset } = useLoading();

    const [inputData, setInputData] = useState({
        name: "",
    });


    const { data, setData } = useFetch({
        method: "GET",
        url: "/companies/" + params.id,
    }, (res) => {
        setInputData({
            name: res.name.replace("PT. ", "").replaceAll(" ", "_")
        });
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
            url: "/companies/" + params.id,
            method: "PUT",
            data: {
                name: "PT. " + inputData.name.replaceAll("_", " ")
            }
        })
        postLoadingUnset();
        if (res?.data?.success) {
            navigate("/admin/company");
        };
    };

    if (!data ) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Edit Company</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-5">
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
                                value={(inputData.name) || ""}
                                onChange={(e) => {
                                    var value = e.target.value.replace("PT.", "");
                                    value = value.replaceAll(" ", "_");
                                    value = value.toUpperCase();
                                    setInputData({...inputData, name: value});
                                }}
                            />
                            <span className="text-xs text-muted-foreground">
                                Space (" ") will be replaced with underscore ("_").<br />
                                Company name will be prefixed with "PT." automatically.<br />
                                Please just enter the company name.
                            </span>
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
