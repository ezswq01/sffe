import {useModal} from "@/store/modal";
import {Loader, Plus, Trash2} from "lucide-react";
import {Link} from "react-router-dom";
import {toSelect} from "@/lib/utils";
import {useFetch} from "@/hooks/useFetch";
import {useState} from "react";
import {Button} from "../ui/button";
import {cx} from "class-variance-authority";
import {useLoading} from "@/store/global";
import {useDataStore} from "@/store/data";
import {CustomSelect} from "../ui/custom-select";
import {fetchApi, is} from "@/helpers/h";
import {menu} from "@/const/data";
import toast from "react-hot-toast";

export function LeadAssignedUser({lead}) {
     const {open} = useModal();

     return (
          <div className="flex flex-col gap-2">
               <h4 className="text-md font-bold">Account Owners</h4>
               <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center flex-wrap gap-2 capitalize">
                         {lead.user_lead_assigned.map((u) => (
                              <div
                                   key={u.id}
                                   onClick={() => {
                                        if (is("business_development_manager") || is("business_development_executive")) 
                                        return toast.error("You are not allowed to change owner of this lead");

                                        return open({
                                             title: "Remove User",
                                             html: <AddUserForm lead_id={lead.id} user_id={u.id} />,
                                             state: true,
                                             description: "Change owner of this lead",
                                             width: "600"
                                        });
                                   }}
                                   className={cx(
                                        "text-sm text-blue-400 px-2 py-1",
                                        "border border-white border-[1px]",
                                        "bg-white text-primary rounded-md flex gap-4 items-center",
                                        "cursor-pointer"
                                   )}
                              >
                                   <span className="uppercase leading-[28px]">{u.name}</span>
                              </div>
                         ))}
                    </div>
               </div>
          </div>
     );
}

export function AddUserForm({lead_id, user_id}) {
     const {triggerLead, setTriggerLead, user, setUser} = useDataStore();
     const {postLoading, postLoadingSet, postLoadingUnset} = useLoading();
     const {close, content} = useModal();
     const [data, setData] = useState(user_id);

     useFetch({
          method: "GET",
          url: "/users/list?",
          condition: !user,
          f: (d) => {
               if (!user) {
                    setUser(d);
               }
          }
     });

     const handleSubmit = async () => {
          postLoadingSet();
          const res = await fetchApi({
               url: "/users/lead/" + lead_id,
               method: "POST",
               data: {
                    user_ids: [
                         data
                    ]
               }
          });
          postLoadingUnset();
          if (res) {
               close();
               setTriggerLead(!triggerLead);
          }
     };

     if (!user) return <Loader className="animate-spin w-3 h-3" />;

     return (
          <div className="flex flex-col gap-4">
               <CustomSelect
                    options={toSelect(user)}
                    onChange={(v) => setData(v?.value)}
                    value={toSelect(user).find((u) => u.value == data)}
                    isClearable
                    placeholder="Select user"
                    menuPlacement="bottom"
               />
               <Button
                    onClick={handleSubmit}
                    disabled={postLoading}
               >
                    {postLoading ? <Loader className="animate-spin w-5 h-5" /> : "Assign"}
               </Button>
          </div>
     );
}
