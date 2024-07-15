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


const columns = [
    {
        accessor: "id",
        header: "Action",
        content: (d) => {
            return (
                <SalesBudgetAction data={d} />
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
]

export const SalesBudget = () => {
    const breadcrumb = useBreadcrumb((state) => state.salesBudget);
    const params = useParams();
    const url = "/sales-budgets/paginate";
    const dataAccessor = (data) => data;
    const navigate = useNavigate();

    return (
        <div className="grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card className="min-w-0">
                <CardHeader>
                    <CardTitle>Sales Budgets</CardTitle>
                    <CardDescription>List of sales budgets in our application</CardDescription>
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
