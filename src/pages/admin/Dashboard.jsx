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
import { DashboardSegmentComp } from "@/components/partial/DashboardSegmentComp";
import { DashboardExpireScoreCard } from "@/components/partial/DashboardExpireScoreCard";

export function Dashboard() {
    return (
        <div className="grid xl:grid-cols-12 gap-4">
            <DashboardFilter />
            <DashboardExpireScoreCard />
            <DashboardValueScoreCard />
            <DashboardLineChart />
            <DashboardLineChartByMonth />
            <DashboardBarChart />
            <DashboardSegmentComp />
            <DashboardLead />
            <DashboardFunnelChart />
            <DashboardSegmentRatio />
            <DashboardPieChartVersionTwo />
            <DashboardPieChart />
            <DashboardPotentialValue />
        </div>
    );
}
