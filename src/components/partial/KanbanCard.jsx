import { cx } from "class-variance-authority";
import { useModal } from "@/store/modal";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";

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
                    variant="default"
                    className="float-end"
                    onClick={(e) => {
                        e.stopPropagation();
                        alert("Move to another status");
                    }}
                >
                    Move to {
                        lead.status_id == 1
                            ? "Prospect"
                            : lead.status_id == 2
                            ? "Hot-Prospect"
                            : lead.status_id == 3
                            ? "Disqualified"
                            : "Account"
                    } <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
            </div>
        </Card>
    );
}
