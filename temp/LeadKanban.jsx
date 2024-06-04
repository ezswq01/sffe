import {Plus} from "lucide-react";
import {useLead} from "@/store/lead";
import {cx} from "class-variance-authority";
import {Fragment} from "react";
import {Button} from "../ui/button";
import {SortableItem} from "@/components/ui/dnd-kit";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {KanbanCard} from "./KanbanCard";
import {useNavigate} from "react-router-dom";

import {
    SortableContext,
    arrayMove,
    horizontalListSortingStrategy,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy
} from "@dnd-kit/sortable";

import {
    DndContext,
    KeyboardSensor,
    PointerSensor,
    closestCenter,
    useSensor,
    useSensors
} from "@dnd-kit/core";

export const LeadKanban = () => {
    const data = useLead((state) => state.data);
    const setData = useLead((state) => state.set);
    const navigate = useNavigate();

    // kanban
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 1
            }
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates
        })
    );

    return (
        <Fragment>
            <div>
                <Button
                    size="md"
                    variant="default"
                    className="flex items-center gap-1 py-2 px-4"
                    onClick={() => {
                        navigate("/admin/lead/create");
                    }}
                >
                    <Plus className="w-[12px] md:w-[14px] aspect-square" />
                    Add New Lead
                </Button>
            </div>
            <div className="w-full overflow-x-auto pb-4">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragOver={(e) => {
                        const getIndex = (id) => {
                            return data.findIndex((item) => item.id == id);
                        };
                        const {active, over} = e;
                        if (!over) return;
                        if (active.id === over.id) return;
                        const oldPosition = getIndex(active.id);
                        const newPosition = getIndex(over.id);
                        setData(arrayMove(data, oldPosition, newPosition));
                    }}
                >
                    <div className="flex items-start gap-5">
                        <SortableContext
                            items={data}
                            strategy={horizontalListSortingStrategy}
                        >
                            {data.map((item) => (
                                <SortableItem id={item.id} key={item.id} className="h-full">
                                    <Card
                                        className={cx(
                                            "min-w-[200px] md:min-w-[275px] lg:min-w-[350px]",
                                            "max-w-[200px] md:max-w-[275px] lg:max-w-[350px]"
                                        )}
                                    >
                                        <CardHeader>
                                            <CardTitle>
                                                <div className="flex items-center justify-between gap-4 h-[30px]">
                                                    <div className="text-lg">{item.name}</div>
                                                </div>
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <DndContext
                                                sensors={sensors}
                                                collisionDetection={closestCenter}
                                                onDragOver={(e) => {
                                                    const getIndex = (id) => {
                                                        return item.leads.findIndex(
                                                            (lead) => lead.id == id
                                                        );
                                                    };
                                                    const {active, over} = e;
                                                    if (!over) return;
                                                    if (active.id === over.id) return;
                                                    const oldPosition = getIndex(active.id);
                                                    const newPosition = getIndex(over.id);
                                                    const statusId = item.id;
                                                    setData(
                                                        data.map((status) => {
                                                            if (status.id == statusId) {
                                                                return {
                                                                    ...status,
                                                                    leads: arrayMove(
                                                                        status.leads,
                                                                        oldPosition,
                                                                        newPosition
                                                                    )
                                                                };
                                                            }
                                                            return status;
                                                        })
                                                    );
                                                }}
                                            >
                                                <div className="grid gap-3">
                                                    <SortableContext
                                                        items={item.leads}
                                                        strategy={verticalListSortingStrategy}
                                                    >
                                                        {item.leads.map((lead) => (
                                                            <SortableItem id={lead.id} key={lead.id} className="h-full">
                                                                <KanbanCard lead={lead} />
                                                            </SortableItem>
                                                        ))}
                                                    </SortableContext>
                                                </div>
                                            </DndContext>
                                        </CardContent>
                                    </Card>
                                </SortableItem>
                            ))}
                        </SortableContext>
                    </div>
                </DndContext>
            </div>
        </Fragment>
    );
};
