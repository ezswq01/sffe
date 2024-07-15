import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { nFormatter, paramDateFormatter, pieChartListColors } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";

export const DashboardPieChart = () => {
    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data, 
        setData
    } = useFetch({
        url: "/dashboards/products/potential-value?" + new URLSearchParams(
            paramDateFormatter(
                dashboardDateFilter?.from,
                dashboardDateFilter?.to
            )
        ),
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
                        <div className="flex justify-center">
                            <PieChartPotential data={data} />
                        </div>
                    )
                }
            </CardContent>
        </Card>
    );
};

export function PieChartPotential({data}) {
    return (
        <Fragment>
            <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                    <Tooltip
                        content={
                            ({ payload }) => {
                                return (
                                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                                        <div className="grid">
                                            {payload.map((i, k) => (
                                                <div
                                                    className="flex flex-col gap-1"
                                                    key={k}
                                                >
                                                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                        {i?.name}
                                                    </span>
                                                    <span className="font-bold">
                                                        {nFormatter(i?.value)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                        }}
                    />
                    <Legend 
                        align="center"
                        verticalAlign="bottom"
                        height={36}
                    />
                    <Pie
                        isAnimationActive={true}
                        data={data}
                        outerRadius="90%"
                        innerRadius="70%"
                        dataKey="total_adhoc"
                        nameKey="name"
                        labelLine={false}
                        fill="#004D98"
                        fontSize="0.75rem"
                        label={
                            ({ name, value }) => {
                                if (value > 0) {
                                    return `${name}, ${nFormatter(value)}`;
                                }
                            }
                        }
                    />
                </PieChart>
            </ResponsiveContainer>
        </Fragment>
    );
}