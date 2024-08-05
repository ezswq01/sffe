import moment from "moment";
import { CalendarIcon } from "@radix-ui/react-icons";
import { cn, toSelect } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Fragment } from "react";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { CustomSelect } from "../ui/custom-select";
import { useDataStore } from "@/store/data";
import { reportingOption } from "@/helpers/h";

export const LeadReportFilter = ({date, setDate}) => {

    const {
        reportingTriggers,
        reportingDataFilter: dataFilter,
        setReportingDataFilter: setDataFilter
    } = useDataStore();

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

    const { data: product } = useFetch({
        method: "GET",
        url: "/products/list?",
        dep: []
    });

    const { data: segment } = useFetch({
        method: "GET",
        url: "/segments/list?",
        dep: []
    });

    const { data: leadStatus } = useFetch({
        method: "GET",
        url: "/lead-statuses/list?",
        dep: []
    });

    if (!user || !product || !segment) return <Loader className="w-3 h-3 animate-spin" />;

    const handleChange = (e) => {
        setDataFilter({
            ...dataFilter,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className={cn("flex lg:flex-row flex-col flex-wrap gap-2")}>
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
                className="w-[280px]"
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
            <CustomSelect
                options={toSelect(user)}
                isClearable
                placeholder="Select user"
                isMulti
                className="w-[280px]"
                menuPlacement="auto"
                value={user && dataFilter.user_ids ? dataFilter.user_ids : []}
                onChange={(v) => {
                    setDataFilter({
                        ...dataFilter,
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
                value={branch && dataFilter.branch_ids ? dataFilter.branch_ids : []}
                onChange={(v) => {
                    setDataFilter({
                        ...dataFilter,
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
                value={region && dataFilter.region_ids ? dataFilter.region_ids : []}
                onChange={(v) => {
                    setDataFilter({
                        ...dataFilter,
                        region_ids: v
                    });
                }}
            />
            <CustomSelect
                options={toSelect(product)}
                isClearable
                placeholder="Select product"
                isMulti
                className="w-[280px]"
                menuPlacement="auto"
                value={product && dataFilter.product_ids ? dataFilter.product_ids : []}
                onChange={(v) => {
                    setDataFilter({
                        ...dataFilter,
                        product_ids: v
                    });
                }}
            />
            <CustomSelect
                options={toSelect(segment)}
                isClearable
                placeholder="Select segment"
                isMulti
                className="w-[280px]"
                menuPlacement="auto"
                value={segment && dataFilter.segment_ids ? dataFilter.segment_ids : []}
                onChange={(v) => {
                    setDataFilter({
                        ...dataFilter,
                        segment_ids: v
                    });
                }}
            />
            <CustomSelect
                options={toSelect(leadStatus)}
                isClearable
                placeholder="Select lead status"
                isMulti
                className="w-[280px]"
                menuPlacement="auto"
                value={leadStatus && dataFilter.master_lead_status_ids ? dataFilter.master_lead_status_ids : []}
                onChange={(v) => {
                    setDataFilter({
                        ...dataFilter,
                        master_lead_status_ids: v
                    });
                }}
            />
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
