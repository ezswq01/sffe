import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardLine } from "@/const/data";
import { useModal } from "@/store/modal";
import { DotValue } from "./LineChartDot";

export function DashboardLineChart({ data }) {
    const open = useModal((state) => state.open);

    return (
        <Card className="xl:col-span-12">
            <CardHeader>
                <CardTitle>Value per week</CardTitle>
                <CardDescription>Displaying value per week</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer
                    width="100%"
                    height={350}>
                    <LineChart data={dashboardLine}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                            isAnimationActive={false}
                            type="monotone"
                            dataKey="pv"
                            stroke="#8884d8"
                            dot={<DotValue />}
                            activeDot={{
                                r: 8,
                                onClick: handleClick
                            }}
                        />
                        <Line
                            isAnimationActive={false}
                            type="monotone"
                            dataKey="uv"
                            stroke="#82ca9d"
                            dot={<DotValue />}
                            activeDot={{
                                r: 8,
                                onClick: handleClick
                            }}
                        />
                    </LineChart>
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
