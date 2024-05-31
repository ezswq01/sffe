import { LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardLine } from "@/const/data";
import { useModal } from "@/store/modal";
import { DotValue } from "./LineChartDot";

export function DashboardAreaChart({ data }) {
    const open = useModal((state) => state.open);

    return (
        <Card className="xl:col-span-12">
            <CardHeader>
                <CardTitle>Leads</CardTitle>
                <CardDescription>Displaying Leads</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer
                    width="100%"
                    height={350}>
                    <AreaChart data={dashboardLine}>
                        <defs>
                            <linearGradient
                                id="colorUv"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1">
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
                            <linearGradient
                                id="colorPv"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1">
                                <stop
                                    offset="5%"
                                    stopColor="#82ca9d"
                                    stopOpacity={0.8}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#82ca9d"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area
                            isAnimationActive={false}
                            type="monotone"
                            dataKey="pv"
                            stroke="#8884d8"
                            fill="url(#colorUv)"
                            dot={<DotValue />}
                            activeDot={{
                                r: 8,
                                onClick: handleClick
                            }}
                        />
                        <Area
                            isAnimationActive={false}
                            type="monotone"
                            dataKey="uv"
                            stroke="#82ca9d"
                            fill="url(#colorPv)"
                            dot={<DotValue />}
                            activeDot={{
                                r: 8,
                                onClick: handleClick
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );

    function handleClick(e) {
        open({
            title: "Detail",
            description: "This is a detail",
            html: <div>Detail</div>,
            state: true
        });
    }
}
