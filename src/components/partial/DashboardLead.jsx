import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { nFormatter, paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardLead = () => {
    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-5">
                <CardTitle>Leads Value</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                    <ScoreCardLeads />
                </div>
            </CardContent>
        </Card>
    );
};

export function ScoreCardLeads() {
    const { dt, dashboardDateFilter } = useDataStore();

    const { data: dashboardLead, setData: setDashboardLead } = useFetch({
        url: "/dashboards/leads/value?" + new URLSearchParams({
            ...paramDateFormatter(dashboardDateFilter?.from,dashboardDateFilter?.to),
            ...(!dashboardDateFilter.with_expired && !dashboardDateFilter.near_expired ? {is_not_expired: true} : {}),
            ...(dashboardDateFilter.near_expired ? {near_expired: true} : {}),
            ...(dashboardDateFilter.with_expired ? {with_expired: true} : {}),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
        }),
        method: "GET",
        dep: [dt]
    });

    if (!dashboardLead) return (
        <Loader className="w-3 h-3 animate-spin" />
    );

    return (
        <Fragment>
            <Card className="bg-[#8F9499]">
                <CardHeader className="pb-2">
                    <CardDescription className="text-white">New</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl text-white">
                        {nFormatter(
                            dashboardLead.find(
                                (data) => data.id === 1
                            )?.total_value
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-[#738699]">
                <CardHeader className="pb-2">
                    <CardDescription className="text-white">Prospect</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl text-white">
                        {nFormatter(
                            dashboardLead.find(
                                (data) => data.id === 2
                            )?.total_value
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-[#266099]">
                <CardHeader className="pb-2">
                    <CardDescription className="text-white">Hot Prospect</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl text-white">
                        {nFormatter(
                            dashboardLead.find(
                                (data) => data.id === 3
                            )?.total_value
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-[#4D7399]">
                <CardHeader className="pb-2">
                    <CardDescription className="text-white">Disqualified</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl text-white">
                        {nFormatter(
                            dashboardLead.find(
                                (data) => data.id === 4
                            )?.total_value
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-[#004D98]">
                <CardHeader className="pb-2">
                    <CardDescription className="text-white">Account</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl text-white">
                        {nFormatter(
                            dashboardLead.find(
                                (data) => data.id === 5
                            )?.total_value
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
        </Fragment>
    );
}
