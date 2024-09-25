import { cx } from "class-variance-authority";
import { useModal } from "@/store/modal";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ChevronRight, Trash2 } from "lucide-react";
import { useLoading } from "@/store/global";
import { rupiah } from "@/lib/utils";
import moment from "moment";
import { KanbanDeleteLead } from "./KanbanDeleteLead";
import { StatusMove } from "./KanbanStatusMove";
import { is } from "@/helpers/h";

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
                    {rupiah(lead.lead_service?.total ?? 0)}
                </div>
                <div className="bg-purple-100/70 font-medium text-purple-500 px-3 py-1 text-xs rounded-md">
                    {lead.company?.name}
                </div>
                <div className="bg-purple-100/70 font-medium text-purple-500 px-3 py-1 text-xs rounded-md">
                    {lead.sub_company?.name}
                </div>
                <div className="bg-purple-100/70 font-medium text-purple-500 px-3 py-1 text-xs rounded-md">
                    {lead.product?.name}
                </div>
            </div>
            {is('head_of_business_development') || is('business_development_and_commercial_director')  || is('admin') ? (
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
                ) : null
            }
        </Card>
    );
}
