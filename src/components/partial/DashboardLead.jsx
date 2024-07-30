import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardLead = () => {
    return (
        <Card className="xl:col-span-12">
            <CardHeader className="pb-5">
                <CardTitle>Leads</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-5 gap-4">
                    <ScoreCardLeads />
                </div>
            </CardContent>
        </Card>
    );
};

export function ScoreCardLeads() {
    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data: dashboardLead,
        setData: setDashboardLead
    } = useFetch({
        url: "/dashboards/leads?" + new URLSearchParams({
            ...paramDateFormatter(
                dashboardDateFilter?.from,
                dashboardDateFilter?.to
            ),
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
            <Card className="bg-blue-300/50">
                <CardHeader className="pb-2">
                    <CardDescription className="text-primary">New</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                        {dashboardLead.find((data) => data.id === 1)?.lead_count}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-violet-300/50">
                <CardHeader className="pb-2">
                    <CardDescription className="text-primary">Prospect</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                        {dashboardLead.find((data) => data.id === 2)?.lead_count}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-yellow-300/50">
                <CardHeader className="pb-2">
                    <CardDescription className="text-primary">Hot Prospect</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                        {dashboardLead.find((data) => data.id === 3)?.lead_count}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-red-300/50">
                <CardHeader className="pb-2">
                    <CardDescription className="text-primary">Disqualified</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                        {dashboardLead.find((data) => data.id === 4)?.lead_count}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
            <Card className="bg-green-300/50">
                <CardHeader className="pb-2">
                    <CardDescription className="text-primary">Account</CardDescription>
                    <CardTitle className="text-4xl md:text-3xl lg:text-4xl">
                        {dashboardLead.find((data) => data.id === 5)?.lead_count}
                    </CardTitle>
                </CardHeader>
                <CardContent></CardContent>
            </Card>
        </Fragment>
    );
}
