import { Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useLead } from "@/store/lead";
import { cx } from "class-variance-authority";
import { Fragment, useState } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Button } from "../ui/button";
import { SortableItem } from "@/components/ui/dnd-kit";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SortableContext, arrayMove, horizontalListSortingStrategy, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";



export const LeadKanban = () => {
    const data = useLead((state) => state.data);
    const setData = useLead((state) => state.set);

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
            <AddStatus />
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={(e) => {
                    const getIndex = (id) => {
                        return data.findIndex((item) => item.id == id);
                    };
                    const { active, over } = e;
                    if (!over) return;
                    if (active.id === over.id) return;
                    const oldPosition = getIndex(active.id);
                    const newPosition = getIndex(over.id);
                    setData(arrayMove(data, oldPosition, newPosition));
                }}>
                <div className="flex items-start gap-5">
                    <SortableContext items={data} strategy={horizontalListSortingStrategy}>
                        {data.map((item) => (
                            <SortableItem id={item.id} key={item.id} className="h-full">
                                <Card
                                    className={cx(
                                        "min-w-[200px] md:min-w-[275px] lg:min-w-[350px]",
                                        "max-w-[200px] md:max-w-[275px] lg:max-w-[350px]"
                                    )}>
                                    <CardHeader>
                                        <CardTitle>
                                            <div className="flex items-center justify-between gap-4 h-[30px]">
                                                <div>{item.name}</div>
                                            </div>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <DndContext
                                            sensors={sensors}
                                            collisionDetection={closestCenter}
                                            onDragEnd={(e) => {
                                                const getIndex = (id) => {
                                                    return item.leads.findIndex(
                                                        (lead) => lead.id == id
                                                    );
                                                };
                                                const { active, over } = e;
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
                                            }}>
                                            <div className="grid gap-3">
                                                <SortableContext
                                                    items={item.leads}
                                                    strategy={verticalListSortingStrategy}>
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
        </Fragment>
    );

    function KanbanCard({ lead }) {
        return (
            <Card
                onClick={() => console.log("clicked")}
                className={cx(
                    "p-4 cursor-pointer", "flex flex-col gap-2"
                )}>
                <h3 className="font-medium text-sm line-clamp-2">{lead.name}</h3>
                <div className="flex flex-wrap gap-1">
                    <div className="bg-blue-100/70 font-medium text-blue-500 px-3 py-1 text-xs rounded-md">
                        Gina Roberts
                    </div>
                    <div className="bg-green-100/70 font-medium text-green-500 px-3 py-1 text-xs rounded-md">
                        Rp 45.000.000
                    </div>
                </div>
                <div className="flex flex-col gap-1 text-muted-foreground text-xs p-2 bg-muted rounded-md">
                    <div className="flex flex-col">
                        <span className="text-primary font-medium">Telephone:</span>
                        <span>+1 123 456 7890</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-primary font-medium">Email:</span>
                        <span>sales@sales.com</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-primary font-medium">Content Type:</span>
                        <span>Unknown</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-primary font-medium">Created at:</span>
                        <span>30 May, 2024</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-primary font-medium">Contacted Date:</span>
                        <span>30 May, 2024</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-primary font-medium">Target Date:</span>
                        <span>30 May, 2024</span>
                    </div>
                </div>
            </Card>
        )
    }

    function AddStatus(item) {
        const [inputData, setInputData] = useState({});
        const handleChange = (e) => {
            setInputData({
                ...inputData,
                [e.target.name]: e.target.value
            });
        };
        return (
            <Dialog>
                <DialogTrigger asChild>
                    <div>
                        <Button
                            variant="default"
                            size="md"
                            className="flex items-center gap-1 py-2 px-4">
                            <Plus className="w-[12px] md:w-[14px] aspect-square" />
                            Add Status
                        </Button>
                    </div>
                </DialogTrigger>
                <DialogContent className="w-11/12 max-w-lg">
                    <DialogTitle>Add Status</DialogTitle>
                    <DialogDescription className="mb-5">* Required</DialogDescription>
                    <ScrollArea className="max-h-[70vh]">
                        <div className="grid gap-5">
                            <div className="grid gap-4 mx-1">
                                <Label htmlFor="name" className="required">Lead Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    placeholder="Enter lead name"
                                    value={inputData.name || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-4 mx-1">
                                <Label htmlFor="first_name" className="required">First Name</Label>
                                <Input
                                    id="first_name"
                                    name="first_name"
                                    placeholder="Enter first name"
                                    value={inputData.first_name || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-4 mx-1">
                                <Label htmlFor="last_name" className="required">Last Name</Label>
                                <Input
                                    id="last_name"
                                    name="last_name"
                                    placeholder="Enter last name"
                                    value={inputData.last_name || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-4 mx-1">
                                <Label htmlFor="telephone">Telephone</Label>
                                <Input
                                    id="telephone"
                                    name="telephone"
                                    placeholder="Enter telephone"
                                    value={inputData.telephone || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-4 mx-1">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter email"
                                    value={inputData.email || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-4 mx-1">
                                <Label htmlFor="lead_value">Lead Value (Rp)</Label>
                                <Input
                                    id="lead_value"
                                    name="lead_value"
                                    type="number"
                                    placeholder="Enter lead value"
                                    value={inputData.lead_value || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="flex justify-end">
                                <Button variant="default" size="sm">
                                    Submit
                                </Button>
                            </div>
                        </div>
                    </ScrollArea>
                </DialogContent>
            </Dialog>
        );
    }
};
