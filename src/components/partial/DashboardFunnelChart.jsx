import { Tooltip, ResponsiveContainer, FunnelChart, Funnel, LabelList, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";
import { useModal } from "@/store/modal";
import { LeadByStatus } from "./LeadByStatus";

export const DashboardFunnelChart = () => {
    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-5">
                <CardTitle>Leads Funnel Chart</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex">
                    <ScoreCardLeads />
                </div>
            </CardContent>
        </Card>
    );
};

export function ScoreCardLeads() {
    const { dt, dashboardDateFilter } = useDataStore();
    const { open } = useModal();

    function handleClick(e) {
        open({
            title: "Laed By Status",
            description: "For status: " + e.name,
            html: <LeadByStatus status_id={e.id} />,
            state: true,
            width: "1400"
        });
    }

    const { data: dashboardLead } = useFetch({
        url: "/dashboards/leads?" + new URLSearchParams({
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

    const chartData = dashboardLead.map((d) => {
        if (d.id === 1) {
            return {
                ...d,
                // blue opacity 25%
                fill: "#8F9499",
                sort: 0
            }
        } else if (d.id === 2) {
            return {
                ...d,
                // blue opacity 50%
                fill: "#738699",
                sort: 1
            }
        } else if (d.id === 3) {
            return {
                ...d,
                // blue opacity 75%
                fill: "#266099",
                sort: 3
            }
        } else if (d.id === 4) {
            return {
                ...d,
                // blue opacity 10%
                fill: "#4D7399",
                sort: 2
            }
        } else if (d.id === 5) {
            return {
                ...d,
                // blue opacity 100%
                fill: "#004D98",
                sort: 4
            }
        }
    }).sort((a, b) => a.sort - b.sort);

    return (
        <Fragment>
            <ResponsiveContainer width="100%" height={350}>
                <FunnelChart >
                    <Tooltip
                        content={
                            ({ payload }) => {
                                return (
                                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                                    <div className="grid">
                                    {payload.map((i, k) => (
                                    <div
                                        className="flex flex-col gap-1"
                                        key={k}>
                                        <span className="text-[0.70rem] uppercase text-muted-foreground">
                                            {i?.payload?.name}
                                        </span>
                                        <span className="font-bold">
                                            {i?.payload?.lead_count}
                                        </span>
                                    </div>
                                    ))}
                                    </div>
                                    </div>
                                );
                        }}
                    />
                    <Funnel dataKey="lead_count" data={chartData} isAnimationActive={false}>
                        <LabelList  
                            dataKey="lead_count" 
                            position="center" 
                            fill="#fff" 
                            dy={10}
                            stroke="none"
                            style={{fontSize: "0.75rem"}}
                            formatter={(value) => {
                                return value;
                            }}
                        />
                        <LabelList  
                            dataKey="name"
                            position="center"
                            fill="#fff" 
                            stroke="none"
                            dy={-10}
                            style={{
                                fontSize: "0.75rem",
                                fontWeight: "500",
                            }}
                        />
                        {chartData.map((entry, index) => (
                            <Cell
                                onClick={() => handleClick(entry)}
                                key={`cell-${index}`} 
                                fill={entry.fill} 
                            />
                        ))}
                    </Funnel>
                </FunnelChart>
            </ResponsiveContainer>
        </Fragment>
    );
}
