import moment from "moment";
import {CalendarIcon} from "@radix-ui/react-icons";
import {cn, toSelect} from "@/lib/utils";
import {Button} from "@/components/ui/button";
import {Calendar} from "@/components/ui/calendar";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {Fragment} from "react";
import {useFetch} from "@/hooks/useFetch";
import {Loader} from "lucide-react";
import {CustomSelect} from "../ui/custom-select";
import {useDataStore} from "@/store/data";
import {reportingOption} from "@/helpers/h";
import {Input} from "../ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { cx } from "class-variance-authority";

export const LeadReportFilter = ({date, setDate}) => {
   const {
      reportingTriggers,
      reportingDataFilter: dataFilter,
      setReportingDataFilter: setDataFilter
   } = useDataStore();

   const {data: user} = useFetch({
      method: "GET",
      url: "/users/list?",
      dep: []
   });

   const {data: branch} = useFetch({
      method: "GET",
      url: "/branches/list?",
      dep: []
   });

   const {data: region} = useFetch({
      method: "GET",
      url: "/regions/list?",
      dep: []
   });

   const {data: product} = useFetch({
      method: "GET",
      url: "/products/list?",
      dep: []
   });

   const {data: segment} = useFetch({
      method: "GET",
      url: "/segments/list?",
      dep: []
   });

   const {data: leadStatus} = useFetch({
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

   const yearOptions = new Array(5).fill(0).map((_, i) => ({
      value: moment().subtract(i, "years").format("YYYY"),
      label: moment().subtract(i, "years").format("YYYY")
   }));

   return (
      <div className={cn("flex lg:flex-row flex-col flex-wrap gap-2 items-center")}>
        {dataFilter?.display_type === "monthly_summary" ||
         dataFilter?.display_type === "monthly_detail" ? (
            <Select
               onValueChange={(v) => {
                  setDataFilter({
                     ...dataFilter,
                     year: v
                  });
               }}
            >
               <SelectTrigger className="w-[280px]">
                  <SelectValue placeholder="Select Year" />
               </SelectTrigger>
               <SelectContent>
                  {yearOptions.map((y) => (
                     <SelectItem key={y.value}value={y.value}>
                        {y.label}
                     </SelectItem>
                  ))}
               </SelectContent>
            </Select>
         ) : (
            <>
               <div className="inline-flex items-center space-x-2 p-2 border rounded-md">
                  <Checkbox
                     id="with_expired"
                     name="with_expired"
                     checked={dataFilter.with_expired}
                     onCheckedChange={(e) => {
                        setDataFilter({
                           ...dataFilter,
                           with_expired: e
                        });
                     }}
                  />
                  <label htmlFor="with_expired" className={cx(
                     "text-sm font-medium leading-none",
                     "peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  )}>
                     With Expired
                  </label>
               </div>
               <div className="inline-flex items-center space-x-2 p-2 border rounded-md">
                  <Checkbox
                     id="near_expired"
                     name="near_expired"
                     checked={dataFilter.near_expired}
                     onCheckedChange={(e) => {
                        setDataFilter({
                           ...dataFilter,
                           near_expired: e,
                        });
                     }}
                  />
                  <label htmlFor="near_expired" className={cx(
                     "text-sm font-medium leading-none",
                     "peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  )}>
                     Near Expired
                  </label>
               </div>
               <div className="flex px-2 py-1 border rounded-md gap-2">
                  <span>From</span>
                  <input
                     id="from-date"
                     type="date"
                     placeholder="From date"
                     className="w-fit bg-white outline-none"
                     value={dataFilter?.from ? moment(dataFilter.from).format("YYYY-MM-DD") : ""}
                     onChange={(e) => {
                        setDataFilter({
                           ...dataFilter,
                           from: new Date(e.target.value)
                        });
                     }}
                  />
               </div>
               <div className="flex px-2 py-1 border rounded-md gap-2">
                  <span>To</span>
                  <input
                     id="to-date"
                     type="date"
                     placeholder="To date"
                     className="w-fit bg-white outline-none"
                     value={dataFilter?.to ? moment(dataFilter.to).format("YYYY-MM-DD") : ""}
                     onChange={(e) => {
                        setDataFilter({
                           ...dataFilter,
                           to: new Date(e.target.value)
                        });
                     }}
                  />
               </div>
            </>
         )}
         <CustomSelect
            className="w-[280px]"
            options={reportingOption()}
            value={reportingOption().find((o) => o.value === dataFilter.display_type)}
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
            value={
               leadStatus && dataFilter.master_lead_status_ids
                  ? dataFilter.master_lead_status_ids
                  : []
            }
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
