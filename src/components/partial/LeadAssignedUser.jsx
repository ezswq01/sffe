import { useModal } from "@/store/modal";
import { Loader, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toSelect } from "@/lib/utils";
import { useFetch } from "@/hooks/useFetch";
import { useState } from "react";
import { Button } from "../ui/button";
import { cx } from "class-variance-authority";
import { useLoading } from "@/store/global";
import { useDataStore } from "@/store/data";
import { CustomSelect } from "../ui/custom-select";
import { fetchApi } from "@/helpers/h";

export function LeadAssignedUser() {

    const {
        open
    } = useModal();

    const {
        leadShow: lead
    } = useDataStore();

    return (
        <div className="flex flex-col gap-2">
            <h4 className="text-md font-bold">Assigned Users</h4>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center flex-wrap gap-2 capitalize">
                    {lead.user_lead_assigned.map((u) => (
                        <div
                            key={u.id}
                            className={cx(
                                "text-sm text-blue-400 px-2 py-1",
                                "border border-primary border-[1px]",
                                "bg-primary text-white rounded-md flex gap-4 items-center"
                            )}
                        >
                            <Link className="uppercase leading-[28px]">{u.name}</Link>
                            <button className="text-destructive">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    <div
                        className={cx(
                            "text-sm text-blue-400 px-2 py-1",
                            "border border-primary border-[1px]",
                            "bg-primary text-white rounded-md flex gap-4 items-center"
                        )}
                    >
                        <button
                            className="text-white h-[28px]"
                            onClick={(e) => {
                                open({
                                    title: "Assign User",
                                    description: "Assign a user to this lead",
                                    html: <AddUserForm />,
                                    state: true,
                                    width: "600"
                                });
                            }}
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function AddUserForm() {

    const {
        triggerShowLead,
        setTriggerShowLead,
        leadShow,
        user,
        setUser
    } = useDataStore();

    const [
        data, 
        setData
    ] = useState(
        leadShow?.user_lead_assigned?.map((u) => ({
            value: u.id,
            label: u.name
        })) || []
    );

    const {
        postLoading,
        postLoadingSet,
        postLoadingUnset
    } = useLoading();

    const close = useModal((state) => state.close);

    useFetch({
        method: "GET",
        url: "/users/list?",
        condition: !user,
        f: (d) => {
            if (!user) {
                setUser(d);
            }
        }
    });

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/users/lead/" + leadShow.id,
            method: "POST",
            data: {
                user_ids: data.map((d) => d.value)
            }
        })
        postLoadingUnset();
        if (res) {
            close();
            setTriggerShowLead(!triggerShowLead);
        }
    };

    if (!user) return <Loader className="animate-spin w-8 h-8" />;

    return (
        <div className="grid gap-4">
            <CustomSelect
                options={toSelect(user)}
                value={data || []}
                isClearable
                isMulti
                placeholder="Select user"
                menuPlacement="auto"
                onChange={(v) => setData(v)}
            />
            <Button
                onClick={handleSubmit}
                disabled={postLoading}
            >
                {postLoading 
                    ? <Loader className="animate-spin w-5 h-5" /> 
                    : "Assign"}
            </Button>
        </div>
    );
}
