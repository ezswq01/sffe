import { DashboardBarChart } from "@/components/partial/DashboardBarChart";
import { DashboardFilter } from "@/components/partial/DashboardFilter";
import { DashboardLineChart } from "@/components/partial/DashboardLineChart";
import { addDays } from "date-fns";
import { useState } from "react";

export function Dashboard() {
    const [date, setDate] = useState(defaultDate());

    return (
        <div className="grid gap-4">
            <DashboardFilter date={date} setDate={setDate} />
            <DashboardLineChart />
            <DashboardBarChart />
        </div>
    );

    function defaultDate() {
        return {
            from: new Date(),
            to: addDays(new Date(), 7)
        };
    }
}
