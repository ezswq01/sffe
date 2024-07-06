import { DashboardAreaChart } from "@/components/partial/DashboardAreaChart";
import { DashboardBarChart } from "@/components/partial/DashboardBarChart";
import { DashboardFilter } from "@/components/partial/DashboardFilter";
import { DashboardLead } from "@/components/partial/DashboardLead";
import { DashboardLineChart } from "@/components/partial/DashboardLineChart";
import { DashboardPotentialValue } from "@/components/partial/DashboardPotentialValue";
import { DashboardQuantityScoreCard } from "@/components/partial/DashboardQuantityScoreCard";
import { DashboardSecureLogistic } from "@/components/partial/DashboardSecureLogistic";
import { addDays } from "date-fns";
import { useState } from "react";

export function Dashboard() {
    const [date, setDate] = useState(defaultDate());

    return (
        <div className="grid xl:grid-cols-12 gap-4">
            {/* <DashboardFilter date={date} setDate={setDate} /> */}
            {/* <DashboardQuantityScoreCard /> */}
            {/* <DashboardLineChart /> */}
            <DashboardBarChart />
            {/* <DashboardPotentialValue /> */}
            {/* <DashboardSecureLogistic /> */}
            <DashboardLead />
        </div>
    );

    function defaultDate() {
        return {
            from: new Date(),
            to: addDays(new Date(), 7)
        };
    }
}
