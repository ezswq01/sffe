import moment from "moment";

import { cn, toSelect } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useDataStore } from "@/store/data";
import { priceType } from "@/helpers/h";
import { CustomSelect } from "../ui/custom-select";
import { useFetch } from "@/hooks/useFetch";
import { Checkbox } from "../ui/checkbox";
import { cx } from "class-variance-authority";

export const DashboardFilter = () => {
   const {dashboardDateFilter, setDashboardDateFilter, dashboardTriggers} = useDataStore();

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

   return (
      <div className="xl:col-span-12 p-5 bg-white rounded-md">
         <div className={cn("flex lg:flex-row flex-col flex-wrap gap-2 items-center")}>
            <div className="inline-flex items-center space-x-2 p-2 border rounded-md">
               <Checkbox
                  id="with_expired"
                  name="with_expired"
                  checked={dashboardDateFilter.with_expired}
                  onCheckedChange={(e) => {
                     setDashboardDateFilter({
                        ...dashboardDateFilter,
                        with_expired: e,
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
                  checked={dashboardDateFilter.near_expired}
                  onCheckedChange={(e) => {
                     console.log(e);
                     setDashboardDateFilter({
                        ...dashboardDateFilter,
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
            <div className="flex px-2 py-1 border rounded-md gap-2 bg-white">
               <span>From</span>
               <input
                  id="from-date"
                  type="date"
                  placeholder="From date"
                  className="w-fit bg-white outline-none"
                  value={
                     dashboardDateFilter?.from
                        ? moment(dashboardDateFilter.from).format("YYYY-MM-DD")
                        : ""
                  }
                  onChange={(e) => {
                     setDashboardDateFilter({
                        ...dashboardDateFilter,
                        from: new Date(e.target.value)
                     });
                  }}
               />
            </div>
            <div className="flex px-2 py-1 border rounded-md gap-2 bg-white">
               <span>To</span>
               <input
                  id="to-date"
                  type="date"
                  placeholder="To date"
                  className="w-fit bg-white outline-none"
                  value={
                     dashboardDateFilter?.to
                        ? moment(dashboardDateFilter.to).format("YYYY-MM-DD")
                        : ""
                  }
                  onChange={(e) => {
                     setDashboardDateFilter({
                        ...dashboardDateFilter,
                        to: new Date(e.target.value)
                     });
                  }}
               />
            </div>
            <CustomSelect
               options={priceType}
               isClearable
               placeholder="Select price type"
               className="w-[280px]"
               menuPlacement="auto"
               value={
                  priceType
                     ? priceType?.find((s) => {
                          return s.value == dashboardDateFilter.price_type;
                       })
                     : null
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
               value={
                  branch && dashboardDateFilter.branch_ids ? dashboardDateFilter.branch_ids : []
               }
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
               value={
                  region && dashboardDateFilter.region_ids ? dashboardDateFilter.region_ids : []
               }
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
