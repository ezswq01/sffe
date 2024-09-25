import {Plus} from "lucide-react";
import {cx} from "class-variance-authority";
import {Fragment, useState} from "react";
import {Button} from "../ui/button";
import {SortableItem} from "@/components/ui/dnd-kit";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {KanbanCard} from "./KanbanCard";
import {useDataStore} from "@/store/data";
import {useNavigate} from "react-router-dom";
import {is} from "@/helpers/h";
import {Input} from "../ui/input";

import {
     SortableContext,
     arrayMove,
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

export const LeadKanban = ({lead: data, setLead: setData}) => {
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

     // data
     const [inputSearch, setInputSearch] = useState("");

     return (
          <Fragment>
               {
                    is("admin") ||
                    is("head_of_business_development") ||
                    is("business_development_and_commercial_director") ? (
                         <div className="mb-5">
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
                    ) : null
               }
               <Input
                    className="w-full max-w-[400px] mb-5"
                    placeholder="Search leads"
                    value={inputSearch}
                    onChange={(e) => {
                         setInputSearch(e.target.value);
                    }}
               />
               <div
                    className={cx(
                         "w-full overflow-x-auto pb-4",
                         is("admin") ||
                         is("head_of_business_development") ||
                         is("business_development_and_commercial_director")
                              ? "h-[calc(100vh-96px-96px-40px-20px-100px-1rem-1.25rem-1.25rem)] overflow-y-auto"
                              : "h-[calc(100vh-96px-96px-40px-20px-100px-1rem-1.25rem)] overflow-y-auto"
                    )}
               >
                    <div className="flex items-start gap-5">
                         {data.map((item) => (
                              <div
                                   id={item.id}
                                   key={item.id}
                                   className="h-full"
                              >
                                   <Card
                                        className={cx(
                                             "min-w-[250px] md:min-w-[350px] lg:min-w-[400px]",
                                             "max-w-[250px] md:max-w-[350px] lg:max-w-[400px]"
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
                                                            {item.leads
                                                                 .filter((v) => {
                                                                      if (inputSearch == "") return true;
                                                                      const is_title_contained =
                                                                           v.title
                                                                                ?.toLowerCase().includes(
                                                                                     inputSearch?.toLowerCase()
                                                                                );
                                                                      const is_created_at_contained =
                                                                           v.created_at
                                                                                ?.toLowerCase().includes(
                                                                                     inputSearch?.toLowerCase()
                                                                                );
                                                                      const is_company_name_contained =
                                                                           v.company?.name
                                                                                ?.toLowerCase().includes(
                                                                                     inputSearch?.toLowerCase()
                                                                                );
                                                                      const is_sub_company_name_contained =
                                                                           v.sub_company?.name
                                                                                ?.toLowerCase().includes(
                                                                                     inputSearch?.toLowerCase()
                                                                                );
                                                                      const is_product_name_contained =
                                                                           v.product?.name
                                                                                ?.toLowerCase().includes(
                                                                                     inputSearch?.toLowerCase()
                                                                                );
                                                                      return (
                                                                           is_title_contained 
                                                                           || is_created_at_contained
                                                                           || is_company_name_contained
                                                                           || is_sub_company_name_contained
                                                                           || is_product_name_contained
                                                                      );
                                                                 })
                                                                 .map((lead) => (
                                                                      <SortableItem id={lead.id} key={lead.id} className="h-full">
                                                                           <KanbanCard
                                                                                lead={lead}
                                                                           />
                                                                      </SortableItem>
                                                                 ))}
                                                       </SortableContext>
                                                  </div>
                                             </DndContext>
                                        </CardContent>
                                   </Card>
                              </div>
                         ))}
                    </div>
               </div>
          </Fragment>
     );
};
