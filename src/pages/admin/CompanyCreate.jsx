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

export function CompanyCreate(item) {

    const navigate = useNavigate();
    const breadcrumb = useBreadcrumb((state) => state.companyCreate);

    const [inputData, setInputData] = useState({
        name: "",
        companyType: "PT."  // Default to PT.
    });

    const { postLoading, postLoadingSet, postLoadingUnset } = useLoading();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/companies",
            method: "POST",
            data: {
                name: `${inputData.companyType} ${inputData.name.replaceAll("_", " ")}`
            }
        });
        postLoadingUnset();
        if (res?.data?.success) {
            navigate("/admin/company");
        }
    };

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Create Company</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-5">
                        <div className="grid gap-4 mx-1">
                            <Label htmlFor="companyType" className="required">
                                Company Type
                            </Label>
                            <select
                                id="companyType"
                                name="companyType"
                                value={inputData.companyType}
                                onChange={handleChange}
                                className="form-select"
                            >
                                <option value="PT.">PT.</option>
                                <option value="CV.">CV.</option>
                                <option value="UD.">UD.</option>
				<option value=""></option>
                                {/* Add more types as needed */}
                            </select>

                            <Label htmlFor="name" className="required">
                                Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="Enter name"
                                value={inputData.name || ""}
                                onChange={(e) => {
                                    let value = e.target.value.replace("PT.", "");
                                    value = value.replace("CV.", "");
                                    value = value.replace("UD.", "");
                                    value = value.replaceAll(" ", "_");
                                    value = value.toUpperCase();
                                    setInputData((prevData) => ({ ...prevData, name: value }));
                                }}
                            />
                            <span className="text-xs text-muted-foreground">
                                Space (" ") will be replaced with underscore ("_").<br />
                                Company name will be prefixed with the selected type automatically.<br />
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
