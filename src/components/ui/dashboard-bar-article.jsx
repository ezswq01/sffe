import { dashboardBar } from "@/const/data";
import { rupiah } from "@/lib/utils";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function DashboardBarArticle({ data = dashboardBar }) {
    return (
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
                <Tooltip
                    formatter={(value) => rupiah(value)}
                />
                <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <Bar
                    dataKey="total"
                    fill="currentColor"
                    radius={[4, 4, 0, 0]}
                    className="fill-primary"
                />
            </BarChart>
        </ResponsiveContainer>
    );
}
