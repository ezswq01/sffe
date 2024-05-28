import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { rupiah } from "@/lib/utils";

export function DashboardLineTransaction({ data }) {
    // sort descending
    const sortedData = data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    return (
        <ResponsiveContainer width="100%" height={350}>
            <LineChart
                data={sortedData}
                margin={{
                    top: 5,
                    right: 10,
                    left: 10,
                    bottom: 0
                }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                    content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                            return (
                                <div className="rounded-lg border bg-background p-2 shadow-sm">
                                    <div className="grid grid-cols-1">
                                        <div className="flex flex-col">
                                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                {payload[0].payload.name}
                                            </span>
                                            <span className="font-bold">{rupiah(payload[0].value)}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        }
                        return null;
                    }}
                />
                <Line
                    type="monotone"
                    dataKey="value"
                    strokeWidth={2}
                    activeDot={{
                        r: 8,
                        style: { fill: "#888888" }
                    }}
                    style={{
                        stroke: "#888888"
                    }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
