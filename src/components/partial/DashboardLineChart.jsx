import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardLine } from "@/const/data";
import { useModal } from "@/store/modal";
import { DotValue } from "./LineChartDot";

export function DashboardLineChart({ data }) {
    const open = useModal((state) => state.open);

    return (
        <Card className="xl:col-span-6">
            <CardHeader>
                <CardTitle>Value This Month</CardTitle>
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
                            dataKey="value"
                            stroke="#8884d8"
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
            state: true,
            width: "768"
        });
    }
}
