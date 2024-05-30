import moment from "moment";

import { CalendarIcon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Fragment } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue } from "@/components/ui/select";

export const DashboardFilter = ({ date, setDate }) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Filters</CardTitle>
                <CardDescription>Apply your filter to get data that you need</CardDescription>
            </CardHeader>
            <CardContent>
                <div className={cn("flex gap-2")}>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                id="date"
                                variant={"outline"}
                                className={cn(
                                    "w-[300px] justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                )}>
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date?.from ? (
                                    date.to ? (
                                        <Fragment>
                                            {formatDate(date.from)} - {formatDate(date.to)}
                                        </Fragment>
                                    ) : (
                                        formatDate(date.from)
                                    )
                                ) : (
                                    <span>Pick a date</span>
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selected={date}
                                onSelect={setDate}
                                numberOfMonths={2}
                            />
                        </PopoverContent>
                    </Popover>
                    <Select>
                        <SelectTrigger className="max-w-[300px]">
                            <SelectValue placeholder="Select Lead Type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup></SelectGroup>
                        </SelectContent>
                    </Select>
                    <Button variant="default" size="default">
                        <span>Apply Filter</span>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );

    function formatDate(date) {
        return moment(date).format("MMM DD, YYYY");
    }
};
