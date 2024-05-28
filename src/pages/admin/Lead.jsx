import { Fragment, useState } from "react";
import { LeadKanban } from "@/components/partial/LeadKanban";
import { useLead } from "@/store/lead";
import { CircleDashed } from "lucide-react";
import { useFetch } from "@/hooks/useFetch";

export const Lead = () => {
    const [view, setView] = useState("kanban");
    const data = useLead(state => state.data);
    const get = useLead(state => state.get);
    useFetch(get);
    if (!data) return <CircleDashed className="animate-spin" />;
    return (
        <Fragment>
            {view == "kanban" && (
                <LeadKanban />
            )}
        </Fragment>
    );
};
