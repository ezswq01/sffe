import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { nFormatter, paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardPotentialValue = () => {
    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data, 
        setData
    } = useFetch({
        url: "/dashboards/products/potential-value?" + new URLSearchParams({
            ...paramDateFormatter(dashboardDateFilter?.from,dashboardDateFilter?.to),
            ...(!dashboardDateFilter.with_expired && !dashboardDateFilter.near_expired ? {is_not_expired: true} : {}),
            ...(dashboardDateFilter.near_expired ? {near_expired: true} : {}),
            ...(dashboardDateFilter.with_expired ? {with_expired: true} : {}),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "1,2,3"
        }),
        method: "GET",
        dep: [dt]
    });

    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-5">
                <CardTitle>Potential Value</CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !data ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <div className="grid md:grid-cols-3 gap-4">
                            <ScoreCardProduct data={data} />
                        </div>
                    )
                }
            </CardContent>
        </Card>
    );
};

export function ScoreCardProduct({data}) {
    return (
        <Fragment>
            {data.map((item, index) => (
                <Fragment key={index}>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>{item.name} Reguler</CardDescription>
                            <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                                {nFormatter(item.total_reguler, 1)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>{item.name} AdHoc</CardDescription>
                            <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                                {nFormatter(item.total_adhoc, 1)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent></CardContent>
                    </Card>
                </Fragment>
            ))}
        </Fragment>
    );
}