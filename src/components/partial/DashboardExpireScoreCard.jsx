import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardBar } from "@/const/data";
import { nFormatter, paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardExpireScoreCard = () => {
    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-2">
                <CardTitle>
                    Expiry Leads
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                    <ScoreCardNearExpired />
                    <ScoreCardExpired />
                </div>
            </CardContent>
        </Card>
    );
};

export function ScoreCardNearExpired() {
    const { dt, dashboardDateFilter } = useDataStore();
    const { data, setData } = useFetch({
        url: "/dashboards/leads/expiry?" + new URLSearchParams({
            ...paramDateFormatter(dashboardDateFilter?.from,dashboardDateFilter?.to),
            // ...(!dashboardDateFilter.with_expired ? {is_not_expired: true} : {}),
            near_expired: true,
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "1,2,3"
        }),
        method: "GET",
        dep: [dt]
    });
    return (
        <Fragment>
            {!data ? (
                <div className="flex">
                    <Loader className="w-3 h-3 animate-spin" />
                </div>
            ) : (
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Near Expire Leads</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                            {data.total_leads}
                        </CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            )}
        </Fragment>
    );
}

export function ScoreCardExpired() {
    const { dt, dashboardDateFilter } = useDataStore();
    const { data, setData } = useFetch({
        url: "/dashboards/leads/expiry?" + new URLSearchParams({
            ...paramDateFormatter(dashboardDateFilter?.from,dashboardDateFilter?.to),
            ...(!dashboardDateFilter.with_expired ? {is_not_expired: true} : {}),
            expired: true,
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "1,2,3"
        }),
        method: "GET",
        dep: [dt]
    });
    return (
        <Fragment>
            {!data ? (
                <div className="flex">
                    <Loader className="w-3 h-3 animate-spin" />
                </div>
            ) : (
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Expired Leads</CardDescription>
                        <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                            {data.total_leads}
                        </CardTitle>
                    </CardHeader>
                    <CardContent></CardContent>
                </Card>
            )}
        </Fragment>
    );
}
