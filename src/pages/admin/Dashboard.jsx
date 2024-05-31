import { DashboardAreaChart } from "@/components/partial/DashboardAreaChart";
import { DashboardBarChart } from "@/components/partial/DashboardBarChart";
import { DashboardFilter } from "@/components/partial/DashboardFilter";
import { DashboardLineChart } from "@/components/partial/DashboardLineChart";
import { DashboardScoreCard } from "@/components/partial/DashboardScoreCard";
import { addDays } from "date-fns";
import { useState } from "react";

export function Dashboard() {
    const [date, setDate] = useState(defaultDate());

    return (
        <div className="grid xl:grid-cols-12 gap-4">
            <DashboardFilter date={date} setDate={setDate} />
            <DashboardScoreCard />
            <DashboardLineChart />
            <DashboardBarChart />
            <DashboardAreaChart />
        </div>
    );

    function defaultDate() {
        return {
            from: new Date(),
            to: addDays(new Date(), 7)
        };
    }
}
