import moment from "moment";

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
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

function defaultDate() {
    return {
        from: new Date(),
        to: addDays(new Date(), 7)
    };
}

function formatDate(date) {
    return moment(date).format("MMM DD, YYYY");
}

export const LeadReportFilter = ({date, setDate}) => {
    const [dataFilter, setDataFilter] = useState({
        clients: "",
        lead_types: "",
        company_name: "",
        product_id: "",
        segment_id: "",
        date: defaultDate()
    });
    
    const user = useUser((state) => state.data);
    const getUser = useUser((state) => state.get);
    const contentType = useContentType((state) => state.data);
    const getContentType = useContentType((state) => state.get);
    const product = useProduct((state) => state.data);
    const getProduct = useProduct((state) => state.get);
    const segment = useSegment(state=>state.data);
    const getSegment = useSegment(state=>state.get);

    useFetch({
        fetchFunction: getUser,
        dep: [],
        additionalParams: {}
    });
    useFetch({
        fetchFunction: getContentType,
        dep: [],
        additionalParams: {}
    });
    useFetch({
        fetchFunction: getProduct,
        dep: [],
        additionalParams: {}
    });
    useFetch({
        fetchFunction: getSegment,
        dep: [],
        additionalParams: {}
    });

    if (!user || !contentType || !product || !segment) return <Loader className="w-8 h-8 animate-spin" />;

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
                            !dataFilter?.date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dataFilter?.date?.from ? (
                            dataFilter?.date.to ? (
                                <Fragment>
                                    {formatDate(dataFilter?.date.from)} -{" "}
                                    {formatDate(dataFilter?.date.to)}
                                </Fragment>
                            ) : (
                                formatDate(dataFilter?.date.from)
                            )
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
                        defaultMonth={dataFilter?.date?.from}
                        selected={dataFilter?.date}
                        onSelect={(e) => {
                            setDataFilter({
                                ...dataFilter,
                                date: e
                            });
                        }}
                    />
                </PopoverContent>
            </Popover>
            <CustomSelect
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
            </div>
            <Button
                variant="default"
                size="default"
            >
                <span>Apply Filter</span>
            </Button>
        </div>
    );

    function formatDate(date) {
        return moment(date).format("MMM DD, YYYY");
    }
};
