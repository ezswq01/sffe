import {Fragment, useState} from "react";
import {LeadKanban} from "@/components/partial/LeadKanban";
import {CalendarDays, Loader, Table} from "lucide-react";
import {useFetch} from "@/hooks/useFetch";
import {BreadcrumbIo} from "@/components/ui/breadcrumb-io";
import {useBreadcrumb} from "@/store/breadcrumb";
import {useDataStore} from "@/store/data";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {cx} from "class-variance-authority";
import {Checkbox} from "@/components/ui/checkbox";
import {ToggleGroup, ToggleGroupItem} from "@/components/ui/toggle-group";
import {LeadDatatable} from "@/components/partial/LeadDatatable";

export const Lead = () => {
     const breadcrumb = useBreadcrumb((state) => state.lead);

     const {triggerLead} = useDataStore();
     const [view, setView] = useState("kanban");
     const [withExpired, setWithExpired] = useState(false);
     const [withNearExpired, setWithNearExpired] = useState(false);

     const {data: lead, setData: setLead} = useFetch({
          method: "GET",
          dep: [triggerLead, view, withExpired, withNearExpired],
          url: view == "kanban" ? "/leads/search?" +
               new URLSearchParams({
                    ...(!withExpired && !withNearExpired ? {is_not_expired: true} : {}),
                    ...(withNearExpired ? {near_expired: true} : {}),
                    ...(withExpired ? {with_expired: true} : {}),
               }) : "/leads/all?" + new URLSearchParams({
               ...(!withExpired && !withNearExpired ? {is_not_expired: true} : {}),
               ...(withNearExpired ? {near_expired: true} : {}),
               ...(withExpired ? {with_expired: true} : {}),
          }),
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
                         <ToggleGroup
                              type="single"
                              value={view}
                              onValueChange={(value) => {
                                   setLead(null);
                                   setView(value);
                              }}
                         >
                              <ToggleGroupItem
                                   value="table"
                                   aria-label="Toggle table"
                              >
                                   <Table className="h-4 w-4" />
                              </ToggleGroupItem>
                              <ToggleGroupItem
                                   value="kanban"
                                   aria-label="Toggle kanban"
                              >
                                   <CalendarDays className="h-4 w-4" />
                              </ToggleGroupItem>
                         </ToggleGroup>
                         <div className="flex space-x-4">
                              <div className="flex items-center space-x-2">
                                   <Checkbox
                                        id="with_expired"
                                        name="with_expired"
                                        checked={withExpired}
                                        onCheckedChange={(e) => setWithExpired(e)}
                                   />
                                   <label
                                        htmlFor="with_expired"
                                        className={cx(
                                             "text-sm font-medium leading-none",
                                             "peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        )}
                                   >
                                        Expired
                                   </label>
                              </div>
                              <div className="flex items-center space-x-2">
                                   <Checkbox
                                        id="with_near_expired"
                                        name="with_near_expired"
                                        checked={withNearExpired}
                                        onCheckedChange={(e) => setWithNearExpired(e)}
                                   />
                                   <label
                                        htmlFor="with_near_expired"
                                        className={cx(
                                             "text-sm font-medium leading-none",
                                             "peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        )}
                                   >
                                        Near Expired
                                   </label>
                              </div>
                         </div>
                    </CardHeader>
                    <CardContent>
                         {lead ? (
                              <>
                                   {view == "kanban" && (
                                        <LeadKanban
                                             lead={lead}
                                             setLead={setLead}
                                        />
                                   )}
                                   {view == "table" && (
                                        <LeadDatatable
                                             lead={lead}
                                             setLead={setLead}
                                        />
                                   )}
                              </>
                         ) : (
                              <Loader className="animate-spin w-3 h-3" />
                         )}
                    </CardContent>
               </Card>
          </Fragment>
     );
};
