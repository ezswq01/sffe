import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useModal } from "@/store/modal";
import { DotValue } from "./LineChartDot";
import { useDataStore } from "@/store/data";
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
        triggerDashboard,
        setTriggerDashboard
    } = useDataStore();

    const {
        data: dashboardValueMonth,
        setData: setDashboardValueMonth
    } = useFetch({
        url: "/dashboards/products/weeks?" + params.toString(),
        method: "GET",
        rf: () => {
            setDashboardValueMonth(false);
        },
        f: (d) => {
            setDashboardValueMonth(d);
        },
        dep: [triggerDashboard]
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
                                    formatter={
                                        (value) => {
                                            return [
                                                rupiah(value)
                                            ];
                                        }
                                    }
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
                                    stroke="#8884d8"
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
