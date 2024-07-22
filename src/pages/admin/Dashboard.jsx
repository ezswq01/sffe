import { DashboardAreaChart } from "@/components/partial/DashboardAreaChart";
import { DashboardBarChart } from "@/components/partial/DashboardBarChart";
import { DashboardFilter } from "@/components/partial/DashboardFilter";
import { DashboardFunnelChart } from "@/components/partial/DashboardFunnelChart";
import { DashboardLead } from "@/components/partial/DashboardLead";
import { DashboardLineChart } from "@/components/partial/DashboardLineChart";
import { DashboardPieChart } from "@/components/partial/DashboardPieChart";
import { DashboardPieChartVersionTwo } from "@/components/partial/DashboardPieChartVersionTwo";
import { DashboardPotentialValue } from "@/components/partial/DashboardPotentialValue";
import { DashboardQuantityScoreCard } from "@/components/partial/DashboardQuantityScoreCard";
import { DashboardSecureLogistic } from "@/components/partial/DashboardSecureLogistic";
import { addDays } from "date-fns";
import { useState } from "react";

export function Dashboard() {
    return (
        <div className="grid xl:grid-cols-12 gap-4">
            <DashboardFilter />
            <DashboardQuantityScoreCard />
            <DashboardLineChart />
            <DashboardBarChart />
            <DashboardFunnelChart />
            <DashboardPieChart />
            <DashboardPieChartVersionTwo />
            <DashboardPotentialValue />
            <DashboardLead />
        </div>
    );
}
