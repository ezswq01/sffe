import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useModal } from "@/store/modal";
import { DotValue } from "./LineChartDot";
import { Loader } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import moment from "moment";
import { rupiah } from "@/lib/utils";
import { nFormatter } from "@/helpers/h";

const params = new URLSearchParams({
    month: moment().format("MM"),
    year: moment().format("YYYY")
})

export function DashboardLineChart({ data }) {
    const open = useModal((state) => state.open);

    const {
        data: dashboardValueMonth,
        setData: setDashboardValueMonth
    } = useFetch({
        url: "/dashboards/products/weeks?" + params.toString(),
        method: "GET",
        dep: []
    });

    function handleClick(e) {
        open({
            title: "Detail",
            description: "This is a detail",
            html: <div>Detail</div>,
            state: true,
            width: "768"
        });
    }

    return (
        <Card className="xl:col-span-6">
            <CardHeader>
                <CardTitle>Value This Month</CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !dashboardValueMonth ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <ResponsiveContainer width="100%" height={350}>
                            <LineChart data={dashboardValueMonth}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis 
                                    style={{
                                        fontSize: "0.75rem"
                                    }}
                                    tickFormatter={
                                        (value) => {
                                            return nFormatter(value, 1);
                                        }
                                    }
                                />
                                <Tooltip
                                    content={
                                        ({ payload }) => {
                                            return (
                                                <div className="rounded-lg border bg-background p-2 shadow-sm">
                                                    <div className="grid">
                                                        {payload.map((i, k) => (
                                                            <div
                                                                className="flex flex-col gap-1"
                                                                key={k}>
                                                                <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                                    VALUE ON WEEK {i?.payload?.week}
                                                                </span>
                                                                <span className="font-bold">
                                                                    {rupiah(i?.payload?.total)}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            );
                                    }}
                                />
                                <Legend
                                    formatter={
                                        () => {
                                            return [
                                                "TOTAL VALUE"
                                            ];
                                        }
                                    }
                                />
                                <Line
                                    isAnimationActive={false}
                                    type="monotone"
                                    dataKey="total"
                                    stroke="#004D98"
                                    dot={<DotValue />}
                                    activeDot={{
                                        r: 8,
                                        onClick: handleClick
                                    }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )
                }
            </CardContent>
        </Card>
    );
}
