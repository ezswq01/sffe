import { Fragment, useState } from "react";
import { LeadKanban } from "@/components/partial/LeadKanban";
import { Loader } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { useBreadcrumb } from "@/store/breadcrumb";
import { useDataStore } from "@/store/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Lead = () => {
    const breadcrumb = useBreadcrumb((state) => state.lead);

    const [
        view, setView
    ] = useState("kanban");

    const {
        lead,
        setLead,
        triggerLead
    } = useDataStore();

    useFetch({
        method: "GET",
        url: "/leads/search?",
        f: (d) => {
            setLead(d);
        },
        dep: [
            triggerLead, 
            view
        ]
    });

    if (!lead) return <Loader className="animate-spin w-3 h-3" />;

    return (
        <Fragment>
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            <Card>
                <CardHeader>
                    <CardTitle>Leads</CardTitle>
                    <CardDescription>List of leads in our application</CardDescription>
                </CardHeader>
                <CardContent>
                    {view == "kanban" && <LeadKanban />}
                </CardContent>
            </Card>
        </Fragment>
    );
};
