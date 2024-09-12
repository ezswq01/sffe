import { Loader, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { useLoading } from "@/store/global";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Separator } from "../ui/separator";
import { fetchApi } from "@/helpers/h";
import { useDataStore } from "@/store/data";
import { Slider } from "../ui/slider";
import { Textarea } from "../ui/textarea";

export const LeadTabProgress = ({lead}) => {
   const postLoading = useLoading((state) => state.postLoading);
   const postLoadingSet = useLoading((state) => state.postLoadingSet);
   const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
   const params = useParams();

   const [data, setData] = useState({
      progress: lead.progress || "",
      progress_note: ""
   });

   const {triggerLead, setTriggerLead} = useDataStore();

   const handleSubmit = async () => {
      postLoadingSet();
      const res = await fetchApi({
         url: "/leads/" + params.id,
         method: "PUT",
         data: {
            title: lead.title,
            category_id: lead.category_id,
            segment_id: lead.segment_id,
            product_id: lead.product_id,
            lead_status_id: lead.master_lead_status_id,
            lead_service_id: lead.lead_service_id,
            progress: data.progress,
            progress_note: data.progress_note
         }
      });
      postLoadingUnset();
      if (res) {
         setTriggerLead(!triggerLead);
      }
   };

   return (
      <div className="p-6 border mt-6 rounded-lg">
         <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
               <h4 className="text-md ">Progress</h4>
               <Slider
                  defaultValue={[data.progress || 0]}
                  max={100}
                  step={1}
                  className="w-[60%]"
                  onValueChange={(value) => {
                     setData({
                        progress: value.at(0)
                     });
                  }}
               />
               <span className="text-xs">{data.progress || 0}%</span>
            </div>
            <div className="flex flex-col gap-2">
               <h4 className="text-md ">Progress Note</h4>
               <Textarea
                  placeholder="Enter your progress note here" 
                  value={data.progress_note}
                  onChange={(e) => {
                     setData({
                        ...data,
                        progress_note: e.target.value
                     });
                  }}
               />
            </div>
            <Separator />
            <div className="flex flex-col gap-2">
               <h4 className="text-md ">Last Progress Note</h4>
               <p>{lead?.progress_note}</p>
            </div>
         </div>
         <Separator className="my-6" />
         <div className="flex justify-end">
            <Button
               className="flex gap-2"
               onClick={handleSubmit}
               disabled={postLoading}
            >
               {postLoading ? (
                  <>
                     <Loader
                        strokeWidth="4"
                        className="animate-spin w-4 h-4"
                     />
                     Saving...
                  </>
               ) : (
                  <>
                     <Plus
                        strokeWidth="4"
                        className="w-4 h-4"
                     />
                     Save
                  </>
               )}
            </Button>
         </div>
      </div>
   );
};
