import CanvasJSReact from "@canvasjs/react-charts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { useDataStore } from "@/store/data";
import { Loader } from "lucide-react";
import { Fragment } from "react";
import { useModal } from "@/store/modal";

export const DashboardPieChart = () => {
    const { dt, dashboardDateFilter } = useDataStore();

    const {
        data, 
        setData
    } = useFetch({
        url: "/dashboards/products/potential-value?" + new URLSearchParams({
            ...paramDateFormatter(
                dashboardDateFilter?.from,
                dashboardDateFilter?.to
            ),
            user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
            branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
            region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || "",
            lead_master_status_ids: "1,2,3"
        }),
        method: "GET",
        dep: [dt]
    });

    return (
        <Card className="xl:col-span-6">
            <CardHeader className="pb-5">
                <CardTitle>Potential Value</CardTitle>
            </CardHeader>
            <CardContent>
                {
                    !data ? (
                        <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                        <div className="flex justify-center">
                            <PieChartPotential data={data} />
                        </div>
                    )
                }
            </CardContent>
        </Card>
    );
};

export function PieChartPotential({data}) {

    const arr = [];
    const { dt, dashboardDateFilter } = useDataStore();

    data.forEach((d) => {
        if (dashboardDateFilter.price_type === 'adhoc') {
            arr.push({
                name: d?.name + " ADHOC",
                v: d?.total_adhoc
            });
        } else if (dashboardDateFilter.price_type === 'reguler') {
            arr.push({
                name: d?.name + " REG",
                v: d?.total_reguler
            });
        } else {
            arr.push({
                name: d?.name + " REG",
                v: d?.total_reguler
            });
            arr.push({
                name: d?.name + " ADHOC",
                v: d?.total_adhoc
            });
        }
    });

    var CanvasJS = CanvasJSReact.CanvasJS;
    var CanvasJSChart = CanvasJSReact.CanvasJSChart;

    const { open } = useModal();
    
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
        <Fragment>
            <CanvasJSChart
                options={{
                    animationEnabled: true,
                    data: [{
                        type: "doughnut",
                        toolTipContent: "<b>{label}</b>: {y} (#percent%)",
                        indexLabel: "{label} - #percent%",
                        dataPoints: arr.map((d, i) => {
                            return {
                                y: d.v,
                                label: d.name,
                            }
                        }),
                    }]
                }}
            />
        </Fragment>
    );
}