import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useBreadcrumb } from "@/store/breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { DatatableAsync } from "@/components/ui/datatable-async";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { SalesBudgetAction } from "./SalesBudgetAction";
import { monthlyOptions, nFormatter } from "@/helpers/h";
import { rupiah } from "@/lib/utils";
import moment from "moment";
import { CustomSelect } from "@/components/ui/custom-select";
import { useState } from "react";

export const SalesBudget = () => {
    const breadcrumb = useBreadcrumb((state) => state.salesBudget);
    const params = useParams();
    const dataAccessor = (data) => data;
    const navigate = useNavigate();

    const [year, setYear] = useState(moment().format("YYYY"));
    const url = "/sales-budgets/paginate?year=" + year;
    const columns = [
        {
            accessor: "id",
            header: "Action",
            content: (d) => {
                return (
                    <SalesBudgetAction data={d} year={year} />
                )
            }
        },
        {
            accessor: "name",
            header: "Name"
        },
        ...monthlyOptions.map((month) => {
            return {
                accessor: `${month.value}`,
                header: month.name,
                content: (d) => {
                    return (
                        nFormatter(
                            d.sales_budgets.find(
                                (i) => i.month == month.value
                            )?.amount || 0
                        )
                    );
                }
            }
        })
    ];
    const yearOptions = new Array(5).fill(0).map(
        (_, i) => ({
            value: moment().subtract(i, 'years').format("YYYY"),
            label: moment().subtract(i, 'years').format("YYYY")
        })
    );

    return (
        <div className="grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card className="min-w-0">
                <CardHeader>
                    <CardTitle>Sales Budgets</CardTitle>
                    <CardDescription>List of sales budgets in our application</CardDescription>
                    <div className="flex items-center !mt-5">
                        <CustomSelect
                            placeholder="Select Year"
                            options={yearOptions}
                            onChange={(e) => setYear(e.value)}
                            value={yearOptions.find((y) => {
                                return y.value == year;
                            })}
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <DatatableAsync
                        columns={columns}
                        url={url}
                        dataAccessor={dataAccessor}
                        tableLayout="auto"
                    />
                </CardContent>
            </Card>
        </div>
    );
};
