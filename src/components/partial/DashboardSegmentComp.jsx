"use client";

import CanvasJSReact from "@canvasjs/react-charts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDataStore } from "@/store/data";
import { paramDateFormatter } from "@/helpers/h";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { useModal } from "@/store/modal";
import { LeadByDeploymentProgress } from "./LeadByDeploymentProgress";

export function DashboardSegmentComp() {
     const {open} = useModal();
     const {dt, dashboardDateFilter} = useDataStore();

     const {data, setData} = useFetch({
          url:
               "/dashboards/leads/quantity-comparison?" +
               new URLSearchParams({
                    ...paramDateFormatter(dashboardDateFilter?.from, dashboardDateFilter?.to),
                    // ...(!dashboardDateFilter.with_expired && !dashboardDateFilter.near_expired? {is_not_expired: true}: {}),
                    ...(dashboardDateFilter.near_expired ? {near_expired: true} : {}),
                    ...(dashboardDateFilter.with_expired ? {with_expired: true} : {}),
                    user_ids: dashboardDateFilter?.user_ids?.map((i) => i.value).join(",") || "",
                    branch_ids: dashboardDateFilter?.branch_ids?.map((i) => i.value).join(",") || "",
                    region_ids: dashboardDateFilter?.region_ids?.map((i) => i.value).join(",") || ""
                    // master_lead_status_ids: "5"
               }),
          method: "GET",
          dep: [dt]
     });

     console.log(data);

     const handleClick = (e) => {
          console.log(e);
          open({
              title: "Lead By Deployement Progress",
              description: "For type: " + e.dataPoint.label,
              html: <LeadByDeploymentProgress type={e.dataPoint.type} />,
              state: true,
              width: "1400"
          });
     };

     var CanvasJS = CanvasJSReact.CanvasJS;
     var CanvasJSChart = CanvasJSReact.CanvasJSChart;

     return (
          <Card className="xl:col-span-6">
               <CardHeader className="pb-5">
                    <CardTitle>Deployment Progress</CardTitle>
               </CardHeader>
               <CardContent className="h-full">
                    {!data ? (
                         <Loader className="w-3 h-3 animate-spin" />
                    ) : (
                         <div className="flex flex-col h-full w-full">
                              <CanvasJSChart
                                   options={{
                                        animationEnabled: true,
                                        data: [{
                                             click: handleClick,
                                             type: "pie",
                                             toolTipContent: "<b>{label}</b>: {y} (#percent%)",
                                             indexLabel: "{label} - #percent%",
                                             dataPoints: data.map((d, i) => {
                                                  return {
                                                       // add on
                                                       id: d.id,
                                                       value: d.value,
                                                       type: d.type,

                                                       // chart
                                                       label: d.name,
                                                       y: parseInt(d.value)
                                                  };
                                             })
                                        }]
                                   }}
                              />
                         </div>
                    )}
               </CardContent>
          </Card>
     );
}
