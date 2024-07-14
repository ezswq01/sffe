import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useModal } from "@/store/modal";
import { useDataStore } from "@/store/data";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { paramDateFormatter } from "@/helpers/h";

export function DashboardBarChart({ data }) {
    const { open } = useModal();
    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data: dashboardProductQuantity,
        setData: setDashboardProductQuantity
    } = useFetch({
        url: "/dashboards/products/quantity?" + new URLSearchParams(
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
            <CardHeader>
                <CardTitle>Product Quantity</CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !dashboardProductQuantity ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={dashboardProductQuantity}>
                                <defs>
                                    <linearGradient
                                        id="barColor"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="2">
                                        <stop
                                            offset="5%"
                                            stopColor="#8884d8"
                                            stopOpacity={0.8}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="#8884d8"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis
                                    dataKey="name"
                                    stroke="#888888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="#888888"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `${value}`}
                                />
                                <Bar
                                    onClick={handleClick}
                                    dataKey="product_qty"
                                    radius={[4, 4, 0, 0]}
                                    fill="url(#barColor)"
                                >
                                    <LabelList 
                                        dataKey="product_qty" 
                                        position="center" 
                                        fill="#333"
                                        style={{
                                            fontSize: 16,
                                            fontWeight: "bold"
                                        }}
                                    />
                                </Bar>
                                <Tooltip
                                    cursor={{ fill: "rgba(0, 0, 0, 0.1)" }}
                                    content={({ active, payload }) => {
                                        if (active && payload) {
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
                                                                    {i?.payload?.total}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    )
                }
            </CardContent>
        </Card>
    );

    function handleClick(e) {
        open({
            title: "Detail",
            description: "This is a detail",
            html: <div>Detail</div>,
            state: true,
            width: "768"
        });
    }
}
