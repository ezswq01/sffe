import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useModal } from "@/store/modal";
import { useDataStore } from "@/store/data";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { paramDateFormatter } from "@/helpers/h";
import { LeadByProduct } from "./LeadByProduct";

export function DashboardBarChart({ data }) {
    const { open } = useModal();
    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data: dashboardProductQuantity
    } = useFetch({
        url: "/dashboards/products/quantity?" + new URLSearchParams({
            ...paramDateFormatter(dashboardDateFilter?.from, dashboardDateFilter?.to),
            ...(!dashboardDateFilter.with_expired ? {is_not_expired: true} : {}),
            ...(dashboardDateFilter.near_expired ? {near_expired: true} : {}),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "5"
        }),
        method: "GET",
        dep: [dt]
    });

    return (
        <Card className="xl:col-span-6">
            <CardHeader>
                <CardTitle>Account Product Quantity</CardTitle>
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
                                            offset="20%"
                                            stopColor="#004D98"
                                            stopOpacity={0.8}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="#004D98"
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
                                    dataKey={
                                        dashboardDateFilter.price_type === "adhoc" 
                                        ? "product_adhoc_qty"
                                        : dashboardDateFilter.price_type === "reguler"
                                        ? "product_reg_qty"
                                        : "product_total_qty"
                                    }
                                    radius={[4, 4, 0, 0]}
                                    fill="url(#barColor)"
                                >
                                    <LabelList 
                                        dataKey={
                                            dashboardDateFilter.price_type === "adhoc" 
                                            ? "product_adhoc_qty"
                                            : dashboardDateFilter.price_type === "reguler"
                                            ? "product_reg_qty"
                                            : "product_total_qty"
                                        }
                                        position="center" 
                                        fill="#FFF"
                                        style={{
                                            fontSize: "0.75rem"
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
                                                    {
                                                        dashboardDateFilter.price_type === "adhoc"
                                                        ? i?.payload?.product_adhoc_qty
                                                        : dashboardDateFilter.price_type === "reguler"
                                                        ? i?.payload?.product_reg_qty
                                                        : i?.payload?.product_total_qty
                                                    }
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
            title: "Lead By Product",
            description: "For product: " + e.payload.name,
            html: <LeadByProduct product_id={e.payload.id} />,
            state: true,
            width: "1400"
        });
    }
}
