import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardLine } from "@/const/data";
import { useModal } from "@/store/modal";

export function DashboardLineChart({ data }) {
    const open = useModal((state) => state.open);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Value per week</CardTitle>
                <CardDescription>Displaying value per week</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer
                    width="100%"
                    height={350}>
                    <LineChart
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5
                        }}
                        data={dashboardLine}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="pv"
                            stroke="#8884d8"
                            activeDot={{
                                r: 8,
                                onClick: handleClick
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="uv"
                            stroke="#82ca9d"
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
