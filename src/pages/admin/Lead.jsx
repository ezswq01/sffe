import { Fragment, useState } from "react";
import { LeadKanban } from "@/components/partial/LeadKanban";
import { useLead } from "@/store/lead";
import { CircleDashed } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";
import { BreadcrumbIo } from "@/components/ui/breadcrumb-io";
import { useBreadcrumb } from "@/store/breadcrumb";

export const Lead = () => {
    const [view, setView] = useState("kanban");
    const data = useLead((state) => state.data);
    const get = useLead((state) => state.get);
    const breadcrumb = useBreadcrumb((state) => state.lead);
    useFetch(get);
    if (!data) return <CircleDashed className="animate-spin" />;
    return (
        <Fragment>
            <BreadcrumbIo breadcrumbs={breadcrumb} />
            {view == "kanban" && <LeadKanban />}
        </Fragment>
    );
};
