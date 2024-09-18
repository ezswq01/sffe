import { LineChart, Line, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useModal } from "@/store/modal";
import { DotValue } from "./LineChartDot";
import { Loader } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import { rupiah } from "@/lib/utils";
import { nFormatter, paramDateFormatter } from "@/helpers/h";
import { useDataStore } from "@/store/data";
import { LeadByMonth } from "./LeadByMonth";

export function DashboardLineChartByMonth({ data }) {
    const open = useModal((state) => state.open);

    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data: dashboardValueMonth,
    } = useFetch({
        url: "/dashboards/leads/target-achievement?" + new URLSearchParams({
            ...paramDateFormatter(dashboardDateFilter?.from, dashboardDateFilter?.to),
            ...(!dashboardDateFilter.with_expired ? {is_not_expired: true} : {}),
            ...(dashboardDateFilter.near_expired ? {near_expired: true} : {}),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "5"
        }),
        method: "GET",
        dep: [dt]
    });

    function handleClick(e, o) {
        const start = o.payload.start;
        const end = o.payload.end;
        open({
            title: "Lead By Month",
            description: start + " - " + end,
            html: <LeadByMonth start={start} end={end} />,
            state: true,
            width: "1400"
        });
    }

    return (
        <Card className="xl:col-span-6">
            <CardHeader>
                <CardTitle>Target vs Achievement per Month</CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !dashboardValueMonth ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <ResponsiveContainer width="100%" height={350}>
                            <LineChart data={dashboardValueMonth}>
                                <CartesianGrid strokeDasharray="3 3" />
                                {/* <XAxis dataKey="month" tickFormatter={
                                    (value) => {
                                        return value;
                                    }
                                } /> */}
                                <YAxis 
                                    style={{
                                        fontSize: "0.75rem"
                                    }}
                                    tickFormatter={
                                        (value) => {
                                            return nFormatter(value, 1);
                                        }
                                    }
                                />
                                <Tooltip
                                    content={
                                        ({ payload }) => {
                                            return (
                                                <div className="grid gap-2">
                                                    {payload.map((i, k) => (
                                                        <div
                                                            className="flex flex-col gap-1 border p-2 rounded-lg bg-white"
                                                            key={k}
                                                        >
                                                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                                Month: {i?.payload?.month}
                                                            </span>
                                                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                                {i?.dataKey.split("_").join(" ").toUpperCase()}
                                                            </span>
                                                            <span className="font-bold">
                                                                {rupiah(
                                                                    i?.value
                                                                )}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            );
                                    }}
                                />
                                <Line
                                    isAnimationActive={false}
                                    type="monotone"
                                    dataKey="achievement_this_month"
                                    stroke="#004D98"
                                    dot={<DotValue />}
                                    activeDot={{
                                        r: 8,
                                        onClick: handleClick
                                    }}
                                />
                                <Line
                                    isAnimationActive={false}
                                    type="monotone"
                                    dataKey="sales_budget_this_month"
                                    stroke="#004D98"
                                    dot={<DotValue />}
                                    activeDot={{
                                        r: 8,
                                        onClick: handleClick
                                    }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )
                }
            </CardContent>
        </Card>
    );
}
