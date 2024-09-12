import { Fragment } from "react";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { useBreadcrumb } from "@/store/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams } from "react-router-dom";
import { LeadAssignedUser } from "@/components/partial/LeadAssignedUser";
import { LeadDetails } from "@/components/partial/LeadDetails";
import { LeadInformation } from "@/components/partial/LeadInformation";
import { LeadTabLead } from "@/components/partial/LeadTabLead";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { LeadTabAddress } from "@/components/partial/LeadTabAddress";
import { LeadTabPIC } from "@/components/partial/LeadTabPIC";
import { LeadTabNote } from "@/components/partial/LeadTabNote";
import { LeadTabServicePrice } from "@/components/partial/LeadTabPServicePrice";
import { LeadTabInformation } from "@/components/partial/LeadTabInformation";
import { useDataStore } from "@/store/data";
import { LeadTabLog } from "@/components/partial/LeadTabLog";
import { LeadTabActivity } from "@/components/partial/LeadTabActivity";
import { LeadTabProgress } from "@/components/partial/LeadTabProgress";

export const LeadShow = () => {
    const breadcrumb = useBreadcrumb((state) => state.leadShow);
    const params = useParams();

    const {
        triggerLead,
        setTriggerLead
    } = useDataStore();

    const {
        data: lead,
        setData: setLead
    } = useFetch({
        url: "/leads/" + params.id,
        method: "GET",
        dep: [triggerLead],
    });

    if (!lead) return <Loader className="animate-spin w-3 h-3" />;

    return (
        <Fragment>
            <BreadcrumbIo breadcrumbs={breadcrumb(params.id)} />
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-8">
                    <div className="bg-white p-4 rounded-lg grid gap-5">
                        <h1 className="font-bold text-lg mb-5">{lead.title}</h1>
                        <Tabs defaultValue="lead">
                            <TabsList className="flex items-center justify-start flex-wrap h-auto gap-2">
                                <TabsTrigger className="min-w-[150px] justify-start border" value="lead">
                                    <span className="font-medium">Lead</span>
                                </TabsTrigger>
                                <TabsTrigger className="min-w-[150px] justify-start border" value="address">
                                    <span className="font-medium">Address</span>
                                </TabsTrigger>
                                <TabsTrigger className="min-w-[150px] justify-start border" value="pic">
                                    <span className="font-medium">PIC</span>
                                </TabsTrigger>
                                <TabsTrigger className="min-w-[150px] justify-start border" value="information">
                                    <span className="font-medium">Information</span>
                                </TabsTrigger>
                                <TabsTrigger className="min-w-[150px] justify-start border" value="myNotes">
                                    <span className="font-medium">My Notes</span>
                                </TabsTrigger>
                                <TabsTrigger className="min-w-[150px] justify-start border" value="progress">
                                    <span className="font-medium">Lead Progress</span>
                                </TabsTrigger>
                                {lead.master_lead_status_id !== 1 && (
                                    <TabsTrigger className="min-w-[150px] justify-start border" value="servicePrice">
                                        <span className="font-medium">Service Price</span>
                                    </TabsTrigger>
                                )}
                                <TabsTrigger className="min-w-[150px] justify-start border" value="activityLog">
                                    <span className="font-medium">Activity Logs</span>
                                </TabsTrigger>
                                <TabsTrigger className="min-w-[150px] justify-start border" value="log">
                                    <span className="font-medium">Logs</span>
                                </TabsTrigger>
                            </TabsList>
                            <TabsContent value="lead">
                                <LeadTabLead lead={lead} />
                            </TabsContent>
                            <TabsContent value="address">
                                <LeadTabAddress lead={lead} />
                            </TabsContent>
                            <TabsContent value="pic">
                                <LeadTabPIC lead={lead} />
                            </TabsContent>
                            <TabsContent value="myNotes">
                                <LeadTabNote lead={lead} />
                            </TabsContent>
                            <TabsContent value="progress">
                                <LeadTabProgress lead={lead} />
                            </TabsContent>
                            <TabsContent value="servicePrice">
                                <LeadTabServicePrice lead={lead} />
                            </TabsContent>
                            <TabsContent value="information">
                                <LeadTabInformation lead={lead} />
                            </TabsContent>
                            <TabsContent value="activityLog">
                                <LeadTabActivity lead={lead} />
                            </TabsContent>
                            <TabsContent value="log">
                                <LeadTabLog lead={lead} />
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
                <div className="col-span-12 lg:col-span-4">
                    <div className="bg-white p-4 rounded-lg grid gap-5">
                        <LeadAssignedUser lead={lead} />
                        <LeadDetails lead={lead} />
                        <LeadInformation lead={lead} />
                    </div>
                </div>
            </div>
        </Fragment>
    );
};
