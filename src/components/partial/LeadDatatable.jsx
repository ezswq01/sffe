import moment from "moment";

import {ChevronRight, Eye, Trash2} from "lucide-react";
import {cx} from "class-variance-authority";
import {Button} from "@/components/ui/button";
import {KanbanDeleteLead} from "@/components/partial/KanbanDeleteLead";
import {StatusMove} from "@/components/partial/KanbanStatusMove";
import {is} from "@/helpers/h";
import {DatatableClient} from "@/components/ui/datatable-client";
import {useModal} from "@/store/modal";
import { useNavigate } from "react-router-dom";

export const LeadDatatable = ({lead, setLead}) => {
   const {open, close} = useModal();
   const navigate = useNavigate();
   return (
      <DatatableClient
         lead={lead}
         setLead={setLead}
         columns={[
            {
               accessorKey: "id",
               header: "Data ID",
               cell: ({row}) => <div className="capitalize">{row.getValue("id")}</div>
            },
            {
               accessorKey: "title",
               header: "Name/Title",
               cell: ({row}) => <div className="capitalize">{row.getValue("title")}</div>
            },
            {
               accessorKey: "master_lead.name",
               header: "Status",
               cell: ({row}) => (
                  <div
                     className={cx(
                        "capitalize",
                        "inline-block",
                        "text-sm font-medium",
                        "rounded-full",
                        "px-2 py-1",
                        "bg-green-100 text-green-700"
                     )}
                  >
                     {row?.original?.master_lead?.name}
                  </div>
               )
            },
            {
               accessorKey: "created_at",
               header: "Created At",
               cell: ({row}) => <div>{moment(row.getValue("created_at")).format("YYYY-MM-DD")}</div>
            },
            {
               accessorKey: "updated_at",
               header: "Updated At",
               cell: ({row}) => <div>{moment(row.getValue("updated_at")).format("YYYY-MM-DD")}</div>
            },
            {
               header: "Actions",
               enableSorting: false,
               cell: ({row}) => {
                  return (
                     <>
                        {is("head_of_business_development") ||
                        is("business_development_and_commercial_director") ||
                        is("admin") ? (
                           <div className="flex gap-2">
                              <Button
                                 size="sm"
                                 variant="default"
                                 className="float-start"
                                 onClick={(e) => {
                                    navigate(`/admin/lead/${row?.original?.id}`);
                                 }}
                              >
                                 <Eye className="w-4 h-4" />
                              </Button>
                              <Button
                                 size="sm"
                                 variant="destructive"
                                 className="float-start"
                                 onClick={(e) => {
                                    e.stopPropagation();
                                    open({
                                       title: "Delete Lead",
                                       description: "Are you sure want to delete this lead?",
                                       html: <KanbanDeleteLead id={row?.original?.id} />,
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
                                       html: <StatusMove id={row?.original?.id} />,
                                       state: true,
                                       width: "578"
                                    });
                                 }}
                              >
                                 <span>Move</span>
                                 <ChevronRight className="w-4 h-4 ml-1" />
                              </Button>
                           </div>
                        ) : null}
                     </>
                  );
               }
            }
         ]}
      />
   );
};
