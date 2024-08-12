import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Fragment, useState } from "react";
import { Loader } from "lucide-react";
import { useBreadcrumb } from "@/store/breadcrumb";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLoading } from "@/store/global";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { fetchApi, monthlyOptions, roleOption } from "@/helpers/h";
import { CustomSelect } from "@/components/ui/custom-select";
import { useDataStore } from "@/store/data";
import { toSelect } from "@/lib/utils";
import { useFetch } from "@/hooks/useFetch";
import moment from "moment";

export function SalesBudgetEdit(item) {

    const navigate = useNavigate();
    const params = useParams();  
    const searchParams = useSearchParams();
    const breadcrumb = useBreadcrumb((state) => state.salesBudgetEdit);
    const currentYear = searchParams.at(0).get("year");

    const [ inputData, setInputData ] = useState({
        data: monthlyOptions.map((i) => ({
            month: i.value,
            year: currentYear,
            amount: 0
        })),
    });

    const { data, setData } = useFetch({
        method: "GET",
        url: "/sales-budgets/" + params.id + "?year=" + currentYear,
        f: (d) => {
            setInputData({
                data: monthlyOptions.map((i) => ({
                    year: currentYear || moment().year(),
                    month: d?.sales_budgets?.find((j) => j.month == i.value)?.month || i.value,
                    amount: d?.sales_budgets?.find((j) => j.month == i.value)?.amount || 0
                }))
            });
        }
    });

    const { postLoading, postLoadingSet, postLoadingUnset } = useLoading();

    const handleChange = (e) => {
        setInputData({
            ...inputData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/sales-budgets/" + params.id,
            method: "PUT",
            data: inputData
        })
        postLoadingUnset();
        if (res?.data?.success) {
            navigate("/admin/sales-budget");
        };
    };

    if (!data) return <Loader className="w-3 h-3 animate-spin" />;

    return (
        <div className="max-w-[768px] mx-auto w-full grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb(params.id)} />
            <Card>
                <CardHeader>
                    <CardTitle><span className="uppercase">{data.name}</span> Sales Budget</CardTitle>
                    <CardDescription>* Required</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {inputData.data.map((item, index) => (
                            <div key={index} className="grid gap-4 mx-1">
                                <Label htmlFor="name">
                                    {moment().month(item.month - 1).format("MMMM")}
                                </Label>
                                <Input
                                    id="budget"
                                    name="budget"
                                    type="number"
                                    placeholder="Enter budget"
                                    value={item.amount}
                                    onChange={(e) => {
                                        const newData = [...inputData.data];
                                        newData[index].amount = e.target.value;
                                        setInputData({
                                            ...inputData,
                                            data: newData
                                        });
                                    }}
                                />
                            </div>
                        ))}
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
