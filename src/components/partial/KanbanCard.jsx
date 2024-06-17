import { cx } from "class-variance-authority";
import { useModal } from "@/store/modal";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ChevronRight, Loader } from "lucide-react";
import { Fragment, useState } from "react";
import { useLoading } from "@/store/global";
import { Combobox } from "../ui/combobox";
import { dummyLeadStatusWithLeads, winProbability } from "@/const/data";
import { toSelect } from "@/lib/utils";
import { Label } from "../ui/label";
import { useLead } from "@/store/lead";
import { Input } from "../ui/input";

export function KanbanCard({lead}) {
    const open = useModal((state) => state.open);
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
            <h3 className="font-medium text-md line-clamp-2">{lead.name}</h3>
            <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                <div className="flex flex-row gap-1 flex-col sm:flex-row">
                    <span>Published On</span>
                    <span>30 May, 2024</span>
                </div>
            </div>
            <div className="flex flex-wrap gap-1 mt-5">
                <div className="bg-blue-100/70 font-medium text-blue-500 px-3 py-1 text-xs rounded-md">
                    Gina Roberts
                </div>
                <div className="bg-green-100/70 font-medium text-green-500 px-3 py-1 text-xs rounded-md">
                    Rp 45.000.000
                </div>
            </div>
            <div className="mt-5">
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
    const moveStatus = useLead((state) => state.moveStatus);
    const close = useModal((state) => state.close);

    const handleChange = (e) => {
        setData({
            ...inputData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await moveStatus(id, data);
        postLoadingUnset();
        if (res) close();
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-4 mx-1">
                <Label
                    htmlFor="lead_status_id"
                    className="required"
                >
                    New Status
                </Label>
                <Combobox
                    placeholder="Select New Status"
                    value={data?.lead_status_id || ""}
                    options={toSelect(dummyLeadStatusWithLeads, "id", "name")}
                    onChange={(value) => {
                        setData({
                            ...data,
                            lead_status_id: value
                        });
                    }}
                />
            </div>
            <div className="grid gap-4 mx-1">
                <Label
                    htmlFor="win_probability"
                    className="required"
                >
                    WIN Probability
                </Label>
                <Combobox
                    placeholder="Select WIN Probability"
                    value={data?.win_probability || ""}
                    options={toSelect(winProbability, "value", "name")}
                    onChange={(value) => {
                        setData({
                            ...data,
                            win_probability: value
                        });
                    }}
                />
            </div>
            {id == 1 && (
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
            )}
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
