import { DashboardBarChart } from "@/components/partial/DashboardBarChart";
import { DashboardFilter } from "@/components/partial/DashboardFilter";
import { DashboardFunnelChart } from "@/components/partial/DashboardFunnelChart";
import { DashboardLead } from "@/components/partial/DashboardLead";
import { DashboardLineChart } from "@/components/partial/DashboardLineChart";
import { DashboardPieChart } from "@/components/partial/DashboardPieChart";
import { DashboardPieChartVersionTwo } from "@/components/partial/DashboardPieChartVersionTwo";
import { DashboardPotentialValue } from "@/components/partial/DashboardPotentialValue";
import { DashboardValueScoreCard } from "@/components/partial/DashboardValueScoreCard";
import { DashboardSegmentRatio } from "@/components/partial/DashboardSegmentRatio";
import { DashboardLineChartByMonth } from "@/components/partial/DashboardLineChartByMonth";

export function Dashboard() {
    return (
        <div className="grid xl:grid-cols-12 gap-4">
            <DashboardFilter />
            <DashboardValueScoreCard />
            <DashboardLineChart />
            <DashboardLineChartByMonth />
            <DashboardBarChart />
            <DashboardLead />
            <DashboardFunnelChart />
            <DashboardSegmentRatio />
            <DashboardPieChartVersionTwo />
            <DashboardPieChart />
            <DashboardPotentialValue />
        </div>
    );
}
