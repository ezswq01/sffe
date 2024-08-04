"use client";

import { LabelList, Pie, PieChart } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useDataStore } from "@/store/data";
import { paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { cx } from "class-variance-authority";
import { useModal } from "@/store/modal";
import { LeadBySegment } from "./LeadBySegment";

export function DashboardSegmentRatio() {

    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data, 
        setData
    } = useFetch({
        url: "/dashboards/leads/segment?" + new URLSearchParams({
            ...paramDateFormatter(
                dashboardDateFilter?.from,
                dashboardDateFilter?.to
            ),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "1,2,3"
        }),
        method: "GET",
        dep: [dt]
    });

    const { open } = useModal();
    
    function handleClick(e) {
        open({
            title: "Lead By Segment",
            description: "For segment: " + e.name,
            html: <LeadBySegment segment_id={e.id} lead_master_status_ids={"1,2,3"} />,
            state: true,
            width: "1400"
        });
    }
    
    const chartConfig = {};

    if (data) data?.forEach((d, i) => {
        chartConfig[d?.name] = {
            label: d?.name,
            color: `hsl(var(--chart-${i + 1}))`,
            value: d?.total,
            id: d?.id
        }
    });

    const chartData = data?.map((d, i) => {
        return {
            label: d?.name,
            value: d?.total,
            fill: `var(--color-${d?.name})`,
            id: d?.id
        }
    });

    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-5">
                <CardTitle>Potential Segment</CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !data ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <ChartContainer
                            config={chartConfig}
                            className={cx(
                                "mx-auto aspect-square max-h-[500px]",
                                "[&_.recharts-pie-label-text]:fill-foreground"
                            )}
                        >
                            <PieChart>
                                <ChartTooltip
                                    cursor={false}
                                    content={<ChartTooltipContent hideLabel />}
                                />
                                <ChartLegend
                                    content={<ChartLegendContent nameKey="label" />}
                                    className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                                />
                                <Pie 
                                    data={chartData} 
                                    dataKey="value" 
                                    nameKey="label" 
                                    onClick={handleClick}
                                >
                                    <LabelList
                                        dataKey="label"
                                        className="fill-background uppercase"
                                        stroke="none"
                                        fontSize={12}
                                        formatter={(v) => {
                                            return (
                                                chartConfig[v]?.label + 
                                                " - " + 
                                                chartConfig[v]?.value
                                            )
                                        }}
                                    />
                                </Pie>
                            </PieChart>
                        </ChartContainer>
                    )
                }
            </CardContent>
        </Card>
    );
}
