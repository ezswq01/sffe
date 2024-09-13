import { Fragment, useState } from "react";
import { LeadKanban } from "@/components/partial/LeadKanban";
import { Loader } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { useBreadcrumb } from "@/store/breadcrumb";
import { useDataStore } from "@/store/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cx } from "class-variance-authority";
import { Checkbox } from "@/components/ui/checkbox";

export const Lead = () => {
   const breadcrumb = useBreadcrumb((state) => state.lead);

   const {triggerLead} = useDataStore();
   const [view, setView] = useState("kanban");
   const [withExpired, setWithExpired] = useState(false);

   const {data: lead, setData: setLead} = useFetch({
      method: "GET",
      url: "/leads/search?" + new URLSearchParams({
         ...(!withExpired ? {is_not_expired: true} : {}),
      }),
      dep: [triggerLead, view, withExpired]
   });

   return (
      <Fragment>
         <BreadcrumbIo breadcrumbs={breadcrumb} />
         <Card>
            <CardHeader className="flex justify-between md:flex-row flex-col gap-2">
               <div className="flex flex-col">
                  <CardTitle>Leads</CardTitle>
                  <CardDescription>List of leads in our application</CardDescription>
               </div>
               <div className="flex items-center space-x-2">
                  <Checkbox
                     id="with_expired"
                     name="with_expired"
                     checked={withExpired}
                     onCheckedChange={(e) => setWithExpired(e)}
                  />
                  <label htmlFor="with_expired" className={cx(
                     "text-sm font-medium leading-none",
                     "peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  )}>
                     With Expired
                  </label>
               </div>
            </CardHeader>
            <CardContent>
               {lead ? (
                  <>
                     {view == "kanban" && <LeadKanban lead={lead} setLead={setLead} />}
                  </>
               ) : (
                  <Loader className="animate-spin w-3 h-3" />
               )}
            </CardContent>
         </Card>
      </Fragment>
   );
};
