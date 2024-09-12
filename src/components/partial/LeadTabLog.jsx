import moment from "moment";
import {cx} from "class-variance-authority";
import {Button} from "../ui/button";
import {Eye} from "lucide-react";
import {useModal} from "@/store/modal";

export const LeadTabLog = ({lead}) => {
   const {open} = useModal();
   return (
      <div className="p-6 border mt-6 rounded-lg">
         <div className="flex flex-col gap-6">
            <div className="border-l-[1px] border-primary pl-4 relative">
               {lead.lead_logs.map((log, index) => (
                  <div
                     className="relative"
                     key={index}
                  >
                     <div
                        className={cx(
                           "absolute top-1 -left-5 h-2 bg-primary",
                           "w-2",
                           "rounded-full"
                        )}
                     />
                     <div className="flex flex-col gap-1 mb-8">
                        <p className="text-sm uppercase font-bold">{log.type}</p>
                        <p className="text-sm text-gray-500">{moment(log.created_at).format("DD MMM YYYY HH:mm")}</p>
                        <p className="text-sm">{log.message}</p>
                        <p className="text-sm">{log.move_note || "No moving note found"}</p>
                        <p className="text-sm">PROGRESS: {log.input?.progress || 0}%</p>
                        <p className="text-sm">PROGRESS NOTE: {log.input?.progress_note}</p>
                        {log.disqualified_note && (
                           <p className="text-sm text-destructive">
                              {log.disqualified_note || "No disqualified note found"}
                           </p>
                        )}
                        <div className="mt-2">
                           <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                 open({
                                    html: (
                                       <div className="grid grid-cols-2 gap-4">
                                          <div>
                                             <p className="text-sm uppercase font-bold">Type</p>
                                             <p className="text-sm">{log.type}</p>
                                          </div>
                                          <div>
                                             <p className="text-sm uppercase font-bold">
                                                Created At
                                             </p>
                                             <p className="text-sm">
                                                {moment(log.created_at).format("DD MMM YYYY HH:mm")}
                                             </p>
                                          </div>
                                          <div>
                                             <p className="text-sm uppercase font-bold">Message</p>
                                             <p className="text-sm">{log.message}</p>
                                          </div>
                                          <div>
                                             <p className="text-sm uppercase font-bold">
                                                Move Note
                                             </p>
                                             <p className="text-sm">
                                                {log.move_note || "No moving note found"}
                                             </p>
                                          </div>
                                          <div>
                                             <p className="text-sm uppercase font-bold">By</p>
                                             <p className="text-sm">{log.user.name}</p>
                                          </div>
                                          <div>
                                             <p className="text-sm uppercase font-bold">Progress</p>
                                             <p className="text-sm">{log.input?.progress || 0}%</p>
                                          </div>
                                          <div>
                                             <p className="text-sm uppercase font-bold">Progress Note</p>
                                             <p className="text-sm">{log.input?.progress_note}</p>
                                          </div>
                                          {log.disqualified_note && (
                                             <div>
                                                <p className="text-sm uppercase font-bold">
                                                   Disqualified Note
                                                </p>
                                                <p className="text-sm text-destructive">
                                                   {log.disqualified_note ||
                                                      "No disqualified note found"}
                                                </p>
                                             </div>
                                          )}
                                          {log.type === "assign" && (
                                             <div>
                                                <p className="text-sm uppercase font-bold">
                                                   Disqualified Note
                                                </p>
                                                <p className="text-sm text-destructive">
                                                   {log.input.user_lead_assigned
                                                      .map((u, i) => u.name)
                                                      .join(", ")}
                                                </p>
                                             </div>
                                          )}
                                       </div>
                                    ),
                                    state: true,
                                    title: "Detail Logs",
                                    description: "",
                                    width: "768"
                                 });
                              }}
                           >
                              <Eye className="w-3 h-3" />
                           </Button>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
   );
};
