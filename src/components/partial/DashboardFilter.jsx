import moment from "moment";

import { CalendarIcon } from "@radix-ui/react-icons";
import { cn, toSelect } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Fragment } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDataStore } from "@/store/data";
import { priceType } from "@/helpers/h";
import { CustomSelect } from "../ui/custom-select";
import { useFetch } from "@/hooks/useFetch";

export const DashboardFilter = () => {

    const { dashboardDateFilter, setDashboardDateFilter, dashboardTriggers } = useDataStore();

    const { data: user } = useFetch({
        method: "GET",
        url: "/users/list?",
        dep: []
    });

    const { data: branch } = useFetch({
        method: "GET",
        url: "/branches/list?",
        dep: []
    });

    const { data: region } = useFetch({
        method: "GET",
        url: "/regions/list?",
        dep: []
    });

    return (
        <div className="xl:col-span-12">
            <div className={cn("flex lg:flex-row flex-col flex-wrap gap-2")}>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            id="dashboardDateFilter"
                            variant={"outline"}
                            className={cn("justify-start text-left font-normal w-[280px]", !dashboardDateFilter && "text-muted-foreground")}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dashboardDateFilter?.from ? (
                                dashboardDateFilter.to ? (
                                    <Fragment>
                                        {formatDate(dashboardDateFilter.from)} - {formatDate(dashboardDateFilter.to)}
                                    </Fragment>
                                ) : (
                                    formatDate(dashboardDateFilter.from)
                                )
                            ) : (
                                <span>Pick a date</span>
                            )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent
                        className="w-auto p-0"
                        align="start">
                        <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={dashboardDateFilter?.from}
                            selected={dashboardDateFilter}
                            onSelect={setDashboardDateFilter}
                            numberOfMonths={2}
                        />
                    </PopoverContent>
                </Popover>
                <CustomSelect
                    options={priceType}
                    isClearable
                    placeholder="Select price type"
                    className="w-[280px]"
                    menuPlacement="auto"
                    value={
                        priceType ? priceType?.find((s) => {
                            return s.value == dashboardDateFilter.price_type
                        }) : null
                    }
                    onChange={(v) => {
                        setDashboardDateFilter({
                            ...dashboardDateFilter,
                            price_type: v?.value
                        });
                    }}
                />
                <CustomSelect
                    options={toSelect(user)}
                    isClearable
                    placeholder="Select user"
                    isMulti
                    className="w-[280px]"
                    menuPlacement="auto"
                    value={user && dashboardDateFilter.user_ids ? dashboardDateFilter.user_ids : []}
                    onChange={(v) => {
                        setDashboardDateFilter({
                            ...dashboardDateFilter,
                            user_ids: v
                        });
                    }}
                />
                <CustomSelect
                    options={toSelect(branch)}
                    isClearable
                    placeholder="Select branch"
                    isMulti
                    className="w-[280px]"
                    menuPlacement="auto"
                    value={branch && dashboardDateFilter.branch_ids ? dashboardDateFilter.branch_ids : []}
                    onChange={(v) => {
                        setDashboardDateFilter({
                            ...dashboardDateFilter,
                            branch_ids: v
                        });
                    }}
                />
                <CustomSelect
                    options={toSelect(region)}
                    isClearable
                    placeholder="Select region"
                    isMulti
                    className="w-[280px]"
                    menuPlacement="auto"
                    value={region && dashboardDateFilter.region_ids ? dashboardDateFilter.region_ids : []}
                    onChange={(v) => {
                        setDashboardDateFilter({
                            ...dashboardDateFilter,
                            region_ids: v
                        });
                    }}
                />
                <Button
                    variant="default"
                    size="default"
                    onClick={dashboardTriggers}
                >
                    <span>Apply Filter</span>
                </Button>
            </div>
        </div>
    );

    function formatDate(date) {
        return moment(date).format("MMM DD, YYYY");
    }
};
