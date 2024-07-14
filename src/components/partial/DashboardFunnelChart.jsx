import { Tooltip, ResponsiveContainer, FunnelChart, Funnel, LabelList } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardFunnelChart = () => {
    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-5">
                <CardTitle>Leads Funnel Chart</CardTitle>
            </CardHeader>
            <CardContent>
                <ScoreCardLeads />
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
        url: "/dashboards/leads?" + new URLSearchParams(
            paramDateFormatter(
                dashboardDateFilter?.from,
                dashboardDateFilter?.to
            )
        ),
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
                // light green 1
                fill: "#cce7c9",
                sort: 1
            }
        } else if (d.id === 2) {
            return {
                ...d,
                // light green 2
                fill: "#b5e7a0",
                sort: 2
            }
        } else if (d.id === 3) {
            return {
                ...d,
                // light green 3
                fill: "#8ee78f",
                sort: 3
            }
        } else if (d.id === 4) {
            return {
                ...d,
                fill: "#ff5252",
                sort: 0
            }
        } else if (d.id === 5) {
            return {
                ...d,
                // light green 4
                fill: "#6de76d",
                sort: 4
            }
        }
    }).sort((a, b) => a.sort - b.sort);

    return (
        <Fragment>
            <ResponsiveContainer width="100%" height={350}>
                <FunnelChart >
                    <Tooltip />
                    <Funnel dataKey="lead_count" data={chartData} animationDuration="0.3s">
                        <LabelList  
                            dataKey="lead_count" 
                            position="center" 
                            fill="#333" 
                            stroke="none"
                            style={{
                                fontSize: 16,
                                fontWeight: "bold"
                            }}
                        />
                    </Funnel>
                </FunnelChart>
            </ResponsiveContainer>
        </Fragment>
    );
}
