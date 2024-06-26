import { Fragment } from "react";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { useBreadcrumb } from "@/store/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams } from "react-router-dom";
import { LeadAssignedUser } from "@/components/partial/LeadAssignedUser";
import { LeadDetails } from "@/components/partial/LeadDetails";
import { LeadInformation } from "@/components/partial/LeadInformation";
import { LeadTabLead } from "@/components/partial/LeadTabLead";
import { useLead } from "@/store/lead";
import { useFetch } from "@/hooks/useFetch";
import { Loader } from "lucide-react";
import { LeadTabAddress } from "@/components/partial/LeadTabAddress";
import { LeadTabPIC } from "@/components/partial/LeadTabPIC";
import { LeadTabNote } from "@/components/partial/LeadTabNote";

export const LeadShow = () => {
    const breadcrumb = useBreadcrumb((state) => state.leadShow);
    const params = useParams();
    const detail = useLead((state) => state.detail);
    const show = useLead((state) => state.show);
    useFetch({
        fetchFunction: show,
        dep: [params.id],
        additionalParams: { 
            id: params.id
        }
    });
    if (!detail) return <Loader className="animate-spin w-4 h-4" />;

    return (
        <Fragment>
            <BreadcrumbIo breadcrumbs={breadcrumb(params.id)} />
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8 bg-white p-4 rounded-lg">
                    <Tabs defaultValue="lead">
                        <TabsList className="grid w-full grid-cols-7">
                            <TabsTrigger value="lead">
                                <span className="font-medium">Lead</span>
                            </TabsTrigger>
                            <TabsTrigger value="address">
                                <span className="font-medium">Address</span>
                            </TabsTrigger>
                            <TabsTrigger value="pic">
                                <span className="font-medium">PIC</span>
                            </TabsTrigger>
                            <TabsTrigger value="information">
                                <span className="font-medium">Information</span>
                            </TabsTrigger>
                            <TabsTrigger value="myNotes">
                                <span className="font-medium">My Notes</span>
                            </TabsTrigger>
                            <TabsTrigger value="servicePrice">
                                <span className="font-medium">Service Price</span>
                            </TabsTrigger>
                            <TabsTrigger value="log">
                                <span className="font-medium">Log</span>
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="lead">
                            <LeadTabLead />
                        </TabsContent>
                        <TabsContent value="address">
                            <LeadTabAddress />
                        </TabsContent>
                        <TabsContent value="pic">
                            <LeadTabPIC />
                        </TabsContent>
                        <TabsContent value="myNotes">
                            <LeadTabNote />
                        </TabsContent>
                    </Tabs>
                </div>
                <div className="col-span-4 bg-white p-4 rounded-lg">
                    <div className="grid gap-5">
                        <LeadAssignedUser />
                        <LeadDetails />
                        <LeadInformation />
                    </div>
                </div>
            </div>
        </Fragment>
    );
};
