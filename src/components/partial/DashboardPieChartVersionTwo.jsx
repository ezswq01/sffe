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

export function DashboardPieChartVersionTwo() {

    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data, 
        setData
    } = useFetch({
        url: "/dashboards/leads/disqualified-reason?" + new URLSearchParams(
            paramDateFormatter(
                dashboardDateFilter?.from,
                dashboardDateFilter?.to
            )
        ),
        method: "GET",
        dep: [dt]
    });

    const { open } = useModal();
    
    function handleClick(e) {
        open({
            title: "Detail",
            description: "This is a detail",
            html: <div>Detail</div>,
            state: true,
            width: "768"
        });
    }
    
    const chartConfig = {};

    if (data) data?.forEach((d, i) => {
        chartConfig[d?.name] = {
            label: d?.name,
            color: `hsl(var(--chart-${i + 1}))`,
            value: d?.total
        }
    });

    const chartData = data?.map((d, i) => {
        return {
            label: d?.name,
            value: d?.total,
            fill: `var(--color-${d?.name})`
        }
    });

    return (
        <Card className="xl:col-span-12">
            <CardHeader className="pb-5">
                <CardTitle>Disqualified Reason</CardTitle>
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
                                    content={
                                        <ChartTooltipContent hideLabel />
                                    }
                                />
                                <ChartLegend
                                    content={<ChartLegendContent nameKey="label" />}
                                    className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                                />
                                <Pie data={chartData} dataKey="value" nameKey="label" onClick={handleClick}>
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
