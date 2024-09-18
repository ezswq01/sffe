import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardBar } from "@/const/data";
import { nFormatter, paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardValueScoreCard = () => {
    const { dt, dashboardDateFilter } = useDataStore();

    const { data, setData } = useFetch({
        url: "/dashboards/products/value?" + new URLSearchParams({
            ...paramDateFormatter(dashboardDateFilter?.from,dashboardDateFilter?.to),
            ...(!dashboardDateFilter.with_expired ? {is_not_expired: true} : {}),
            ...(dashboardDateFilter.near_expired ? {near_expired: true} : {}),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "5",
        }),
        method: "GET",
        dep: [dt]
    });
    
    return (
        <Card className="xl:col-span-12">
            <CardHeader className="pb-2">
                <CardTitle>
                    Account Value
                </CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !data ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <div className="grid md:grid-cols-4 gap-4">
                            <ScoreCardProduct data={data} />
                        </div>
                    )
                }
            </CardContent>
        </Card>
    );
};

export function ScoreCardProduct({ data }) {
    const { dt, dashboardDateFilter } = useDataStore();
    return (
        <Fragment>
            {data.map((item, index) => (
                <Card key={index}>
                    <CardHeader className="pb-2">
                        <CardDescription>{item.name}</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                            {nFormatter(
                                dashboardDateFilter.price_type === 'adhoc' ? 
                                item.total_adhoc :
                                dashboardDateFilter.price_type === 'reguler' ?
                                item.total_reguler :
                                item.total, 1
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            ))}
        </Fragment>
    );
}
