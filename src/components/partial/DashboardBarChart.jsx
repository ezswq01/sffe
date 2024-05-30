import { dashboardBar } from "@/const/data";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useModal } from "@/store/modal";

export function DashboardBarChart({ data }) {
    const open = useModal((state) => state.open);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Product Quantity</CardTitle>
                <CardDescription>Displaying your products quantity flow</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer
                    width="100%"
                    height={350}>
                    <BarChart data={dashboardBar}>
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
                            tickFormatter={(value) => `$${value}`}
                        />
                        <Bar
                            onClick={handleClick}
                            dataKey="total"
                            radius={[4, 4, 0, 0]}
                            fill="currentColor"
                            className="fill-primary"
                        />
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
                                                        <span className="text-[0.70rem] uppercase text-muted-foreground">{i?.payload?.name}</span>
                                                        <span className="font-bold">{i?.payload?.total}</span>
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
