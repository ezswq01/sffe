import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useModal } from "@/store/modal";
import { DotValue } from "./LineChartDot";
import { Loader } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import moment from "moment";
import { rupiah } from "@/lib/utils";
import { nFormatter } from "@/helpers/h";
import { useDataStore } from "@/store/data";
import { LeadByWeek } from "./LeadByWeek";

export function DashboardLineChart({ data }) {
    const open = useModal((state) => state.open);

    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data: dashboardValueMonth,
    } = useFetch({
        url: "/dashboards/products/weeks?" + new URLSearchParams({
            month: moment().format("MM"),
            year: moment().format("YYYY"),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
        }),
        method: "GET",
        dep: [dt]
    });

    function handleClick(e, o) {
        const start = o.payload.start;
        const end = o.payload.end;
        open({
            title: "Lead By Week",
            description: start + " - " + end,
            html: <LeadByWeek start={start} end={end} />,
            state: true,
            width: "1400"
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
                                                        key={k}
                                                    >
                                                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                        VALUE ON WEEK {i?.payload?.week}
                                                    </span>
                                                    <span className="font-bold">
                                                        {rupiah(
                                                            dashboardDateFilter.price_type === "adhoc"
                                                            ? i?.payload?.product_adhoc_val 
                                                            : dashboardDateFilter.price_type === "reguler"
                                                            ? i?.payload?.product_reg_val
                                                            : i?.payload?.total
                                                        )}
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
                                                dashboardDateFilter.price_type === "adhoc" 
                                                ? "TOTAL ADHOC" 
                                                : dashboardDateFilter.price_type === "reguler" 
                                                ? "TOTAL REGULAR" 
                                                : "TOTAL VALUE"
                                            ];
                                        }
                                    }
                                />
                                <Line
                                    isAnimationActive={false}
                                    type="monotone"
                                    dataKey={
                                        dashboardDateFilter.price_type === "adhoc" 
                                        ? "product_adhoc_val" 
                                        : dashboardDateFilter.price_type === "reguler" 
                                        ? "product_reg_val" 
                                        : "total"
                                    }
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
