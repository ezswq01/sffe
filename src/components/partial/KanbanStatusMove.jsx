import { useModal } from "@/store/modal";
import { Button } from "../ui/button";
import { Loader } from "lucide-react";
import { useState } from "react";
import { useLoading } from "@/store/global";
import { winProbability } from "@/const/data";
import { toSelect } from "@/lib/utils";
import { Label } from "../ui/label";
import { useDataStore } from "@/store/data";
import { useFetch } from "@/hooks/useFetch";
import { fetchApi, is } from "@/helpers/h";
import { CustomSelect } from "../ui/custom-select";
import { Textarea } from "../ui/textarea";
import toast from "react-hot-toast";

export function StatusMove({ id }) {
    const [data, setData] = useState({
        lead_status_id: null,
        move_note: "",
        probability: null
    });
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const close = useModal((state) => state.close);

    const { leadStatus, setLeadStatus, setLead, setTriggerLead, triggerLead } = useDataStore();

    const handleSubmit = async () => {
        if (
            !is('admin')                                         &&
            !is('head_of_business_development')                  &&
            !is('business_development_and_commercial_director')
        ) {
            return toast("You are not allowed to perform this action");
        }
        if (!data.lead_status_id || !data.move_note || !data.probability) {
            return toast.error("Please fill all required fields");
        }
        if (data.lead_status_id == 4 && !data.disqualified_reason_id) {
            return toast.error("Please fill all required fields");
        }
        postLoadingSet();
        const res = await fetchApi({
            url: "/leads/" + id + "/status",
            method: "PUT",
            data: data
        });
        postLoadingUnset();
        if (res?.data?.success) {
            setLead(false);
            setTriggerLead(!triggerLead);
            close();
        }
    };

    useFetch({
        method: "GET",
        url: "/lead-statuses/list",
        condition: !leadStatus,
        f: (d) => {
            if (!leadStatus) {
                setLeadStatus(d);
            }
        }
    });

    const {
        data: reasons
    } = useFetch({
        method: "GET",
        url: "/disqualified-reasons/list",
    });

    if (!leadStatus) return <Loader className="animate-spin w-3 h-3" />;

    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-4 mx-1">
                <Label
                    htmlFor="lead_status_id"
                    className="required"
                >
                    New Status
                </Label>
                <CustomSelect
                    options={toSelect(leadStatus)}
                    isClearable
                    placeholder="Select New Status"
                    menuPlacement="auto"
                    value={
                        leadStatus
                            ? toSelect(leadStatus)?.find((s) => {
                                  return s.value == data.lead_status_id;
                              })
                            : null
                    }
                    onChange={(v) => {
                        setData({
                            ...data,
                            lead_status_id: v?.value
                        });
                    }}
                />
            </div>
            <div className="grid gap-4 mx-1">
                <Label
                    htmlFor="probability"
                    className="required"
                >
                    WIN Probability
                </Label>
                <CustomSelect
                    options={toSelect(winProbability, "value", "name")}
                    isClearable
                    placeholder="Select WIN Probability"
                    menuPlacement="auto"
                    value={toSelect(winProbability, "value", "name")?.find((s) => {
                        return s.value == data.probability;
                    })}
                    onChange={(v) => {
                        setData({
                            ...data,
                            probability: v?.value
                        });
                    }}
                />
            </div>
            <div className="grid gap-4 mx-1">
                <Label
                    htmlFor="move_note"
                    className="required"
                >
                    Move Note
                </Label>
                <Textarea
                    id="move_note"
                    name="move_note"
                    placeholder="Enter Note"
                    value={data?.move_note || ""}
                    onChange={(e) => {
                        setData({
                            ...data,
                            move_note: e.target.value
                        });
                    }}
                />
            </div>
            {data.lead_status_id == 4 && (
                <div className="grid gap-4 mx-1">
                    <Label
                        htmlFor="disqualified_reason_id"
                        className="required"
                    >
                        Disqualified Reason
                    </Label>
                    <CustomSelect
                        options={toSelect(reasons)}
                        isClearable
                        placeholder="Select Reason"
                        menuPlacement="auto"
                        value={
                            reasons
                                ? toSelect(reasons)?.find((s) => {
                                    return s.value == data.disqualified_reason_id;
                                })
                                : null
                        }
                        onChange={(v) => {
                            setData({
                                ...data,
                                disqualified_reason_id: v?.value
                            });
                        }}
                    />
                </div>
            )}
            <div className="flex justify-end gap-4">
                <Button
                    onClick={handleSubmit}
                    disabled={postLoading}
                >
                    {postLoading ? <Loader className="animate-spin w-5 h-5" /> : "Submit"}
                </Button>
            </div>
        </div>
    );
}
