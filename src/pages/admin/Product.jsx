import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useBreadcrumb } from "@/store/breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { ProductAction } from "./ProductAction";
import { DatatableAsync } from "@/components/ui/datatable-async";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";


const columns = [
    {
        accessor: "id",
        header: "Action",
        content: (d) => {
            return (
                <ProductAction data={d} />
            )
        }
    },
    {
        accessor: "name",
        header: "Name"
    },
    {
        accessor: "created_at",
        header: "Time",
        content: (d) => {
            return d.created_at ? moment(d.created_at).format("YYYY-MM-DD HH:mm:ss") : "-";
        }
    }
]

export const Product = () => {
    const breadcrumb = useBreadcrumb((state) => state.product);
    const params = useParams();
    const url = "/products/paginate";
    const dataAccessor = (data) => data;
    const navigate = useNavigate();

    return (
        <div className="grid gap-4 md:gap-8">
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Products</CardTitle>
                    <CardDescription>List of products in our application</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-5">
                        <Button
                            size="md"
                            variant="default"
                            className="flex items-center gap-1 py-2 px-4"
                            onClick={() => navigate("/admin/product/create")}
                        >
                            <Plus className="w-[12px] md:w-[14px] aspect-square" />
                            Add New Product
                        </Button>
                    </div>
                    <DatatableAsync
                        columns={columns}
                        url={url}
                        dataAccessor={dataAccessor}
                    />
                </CardContent>
            </Card>
        </div>
    );
};
