import { cx } from "class-variance-authority";
import { useModal } from "@/store/modal";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ChevronRight, Loader, Trash2 } from "lucide-react";
import { Fragment, useState } from "react";
import { useLoading } from "@/store/global";
import { Combobox } from "../ui/combobox";
import { dummyLeadStatusWithLeads, winProbability } from "@/const/data";
import { rupiah, toSelect } from "@/lib/utils";
import { Label } from "../ui/label";
import { useLead } from "@/store/lead";
import { Input } from "../ui/input";
import moment from "moment";
import { useDataStore } from "@/store/data";
import { useFetch } from "@/hooks/useFetch";
import { fetchApi } from "@/helpers/h";
import { CustomSelect } from "../ui/custom-select";
import { KanbanDeleteLead } from "./KanbanDeleteLead";

export function KanbanCard({lead}) {
    const { open, close } = useModal();
    const { loading, loadingSet, loadingUnset } = useLoading();
    const navigate = useNavigate();
    return (
        <Card
            onClick={() => {
                navigate(`/admin/lead/${lead.id}`);
            }}
            className={cx(
                "transition-all",
                "p-4 cursor-pointer",
                "flex flex-col gap-2",
                "border-dashed border border-muted-foreground/30",
                "hover:bg-muted/30"
            )}
        >
            <h3 className="font-bold text-md line-clamp-2">{lead.title}</h3>
            <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                <div className="flex flex-row gap-1 flex-col sm:flex-row">
                    <span>Published On</span>
                    <span>
                    {moment(lead.created_at).format("DD MMM, YYYY")}
                    </span>
                </div>
            </div>
            <div className="flex flex-wrap gap-1 mt-5">
                <div className="bg-blue-100/70 font-medium text-blue-500 px-3 py-1 text-xs rounded-md">
                    {lead.first_name} {lead.last_name}
                </div>
                <div className="bg-green-100/70 font-medium text-green-500 px-3 py-1 text-xs rounded-md">
                    {rupiah(lead.value_price)}
                </div>
            </div>
            <div className="mt-5">
                <Button 
                    size="sm"
                    variant="destructive"
                    className="float-start"
                    onClick={(e) => {
                        e.stopPropagation();
                        open({
                            title: "Delete Lead",
                            description: "Are you sure want to delete this lead?",
                            html: <KanbanDeleteLead id={lead.id} />,
                            state: true,
                            width: "578"
                        });
                    }}
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
                <Button
                    size="sm"
                    variant="outline"
                    className="float-end"
                    onClick={(e) => {
                        e.stopPropagation();
                        open({
                            title: "Move Lead",
                            description: "Move this lead to another status",
                            html: <StatusMove id={lead.id} />,
                            state: true,
                            width: "578"
                        });
                    }}
                >
                    <span>Move</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
            </div>
        </Card>
    );
}

export function StatusMove({id}) {
    const [data, setData] = useState({});
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const close = useModal((state) => state.close);

    const {
        leadStatus,
        setLeadStatus,
        lead,
        setLead,
        setTriggerLead,
        triggerLead
    } = useDataStore();

    const handleChange = (e) => {
        setData({
            ...inputData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/leads/" + id + "/status",
            method: "PUT",
            data: data
        })
        postLoadingUnset();
        if (res?.data?.success) {
            setLead(false);
            setTriggerLead(!triggerLead);
            close();
        };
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
                        leadStatus ? toSelect(leadStatus)?.find((s) => {
                            return s.value == data.lead_status_id
                        }) : null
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
                    value={
                        toSelect(winProbability, "value", "name")?.find((s) => {
                            return s.value == data.probability
                        })
                    }
                    onChange={(v) => {
                        setData({
                            ...data,
                            probability: v?.value
                        });
                    }}
                />
            </div>
            {/* {id == 1 && (
                <Fragment>
                    <div className="grid gap-4 mx-1">
                        <Label
                            htmlFor="no_invoice"
                            className="required"
                        >
                            Invoice Number
                        </Label>
                        <Input
                            id="no_invoice"
                            name="no_invoice"
                            placeholder="Enter invoice number"
                            value={data?.no_invoice || ""}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid gap-4 mx-1">
                        <Label
                            htmlFor="invoice_price"
                            className="required"
                        >
                            Invoice Price
                        </Label>
                        <Input
                            id="invoice_price"
                            name="invoice_price"
                            placeholder="Enter invoice price"
                            value={data?.no_invoice || ""}
                            onChange={handleChange}
                        />
                    </div>
                </Fragment>
            )}
            {data.lead_status_id == 5 && (
                <div className="grid gap-4 mx-1">
                    <Label
                        htmlFor="deal_price"
                        className="required"
                    >
                        Deal Price
                    </Label>
                    <Input
                        id="deal_price"
                        name="deal_price"
                        placeholder="Enter invoice number"
                        value={data?.no_invoice || ""}
                        onChange={handleChange}
                    />
                </div>
            )} */}
            <div className="flex justify-end gap-4">
                <Button
                    onClick={handleSubmit}
                    disabled={postLoading}
                >
                    {postLoading 
                        ? <Loader className="animate-spin w-5 h-5" /> 
                        : "Submit"}
                </Button>
            </div>
        </div>
    );
}
