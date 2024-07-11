import moment from "moment";
import { CalendarIcon } from "@radix-ui/react-icons";
import { cn, toSelect } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Fragment, useState } from "react";
import { useUser } from "@/store/user";
import { useContentType } from "@/store/content-type";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useProduct } from "@/store/product";
import { CustomSelect } from "../ui/custom-select";
import { useSegment } from "@/store/segment";
import { addDays } from "date-fns";
import { useDataStore } from "@/store/data";
import { defaultDate, reportingOption } from "@/helpers/h";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";

export const LeadReportFilter = ({date, setDate}) => {

    const {
        user,
        setUser,
        segment,
        setSegment,
        product,
        setProduct,
        reportingTriggers,
        reportingDataFilter: dataFilter,
        setReportingDataFilter: setDataFilter
    } = useDataStore();

    if (!user || !product || !segment) return <Loader className="w-3 h-3 animate-spin" />;

    const handleChange = (e) => {
        setDataFilter({
            ...dataFilter,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className={cn("flex lg:flex-row flex-col gap-2")}>
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                            "justify-start text-left font-normal min-w-[280px]",
                            !dataFilter?.from && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dataFilter?.from && dataFilter?.to ? (
                            <Fragment>
                                {formatDate(dataFilter?.from)} -{" "}
                                {formatDate(dataFilter?.to)}
                            </Fragment>
                        ) : (
                            <span>Pick a date</span>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent
                    className="w-auto p-0"
                    align="start"
                >
                    <Calendar
                        initialFocus
                        mode="range"
                        numberOfMonths={2}
                        defaultMonth={dataFilter?.from}
                        selected={dataFilter}
                        onSelect={(e) => {
                            setDataFilter({
                                ...dataFilter,
                                ...e
                            });
                        }}
                    />
                </PopoverContent>
            </Popover>
            <CustomSelect
                className="whitespace-nowrap min-w-[200px] lg:max-w-[300px]"
                options={reportingOption()}
                value={
                    reportingOption().find(
                        (o) => o.value === dataFilter.display_type
                    )
                }
                isClearable
                placeholder="Select Display Type"
                menuPlacement="auto"
                onChange={(e) => {
                    setDataFilter({
                        ...dataFilter,
                        display_type: e?.value
                    });
                }}
            />
            {/* <CustomSelect
                className="whitespace-nowrap min-w-[200px] lg:max-w-[300px]"
                options={toSelect(product)}
                value={dataFilter.product_id}
                isClearable
                placeholder="Select product"
                menuPlacement="auto"
                onChange={(value) => {
                    setDataFilter({
                        ...dataFilter,
                        product_id: value
                    });
                }}
            />
            <CustomSelect
                className="whitespace-nowrap min-w-[200px] lg:max-w-[300px]"
                options={toSelect(segment)}
                value={dataFilter.segment_id}
                isClearable
                placeholder="Select segment"
                menuPlacement="auto"
                onChange={(value) => {
                    setDataFilter({
                        ...dataFilter,
                        segment_id: value
                    });
                }}
            />
            <div>
                <Input
                    id="company_name"
                    name="company_name"
                    type="text"
                    placeholder="Enter company name"
                    value={dataFilter.company_name || ""}
                    onChange={handleChange}
                />
            </div> */}
            <Button
                size="default"
                variant="default"
                onClick={reportingTriggers}
            >
                <span>Apply Filter</span>
            </Button>
        </div>
    );

    function formatDate(date) {
        return moment(date).format("MMM DD, YYYY");
    }
};
