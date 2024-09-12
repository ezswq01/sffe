import {Loader, Plus} from "lucide-react";
import {Button} from "../ui/button";
import {useLoading} from "@/store/global";
import {useState} from "react";
import {useParams} from "react-router-dom";
import {Separator} from "../ui/separator";
import {Input} from "../ui/input";
import {fetchApi, is} from "@/helpers/h";
import {useDataStore} from "@/store/data";

export const LeadTabPIC = ({lead}) => {
   const postLoading = useLoading((state) => state.postLoading);
   const postLoadingSet = useLoading((state) => state.postLoadingSet);
   const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
   const params = useParams();

   const [data, setData] = useState({
      name: lead.pic?.name || "",
      contact: lead.pic?.contact || "",
      job_position: lead.pic?.job_position || "",
      email: lead.pic?.email || "",

      name_2: lead.pic?.name_2 || "",
      contact_2: lead.pic?.contact_2 || "",
      job_position_2: lead.pic?.job_position_2 || "",
      email_2: lead.pic?.email_2 || "",

      name_3: lead.pic?.name_3 || "",
      contact_3: lead.pic?.contact_3 || "",
      job_position_3: lead.pic?.job_position_3 || "",
      email_3: lead.pic?.email_3 || ""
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
            lead_pic_id: lead.lead_pic_id,
            pic: {
               name: data.name,
               contact: data.contact,
               job_position: data.job_position,
               email: data.email,

               name_2: data?.name_2 || "",
               contact_2: data?.contact_2 || "",
               job_position_2: data?.job_position_2 || "",
               email_2: data?.email_2 || "",

               name_3: data?.name_3 || "",
               contact_3: data?.contact_3 || "",
               job_position_3: data?.job_position_3 || "",
               email_3: data?.email_3 || ""
            }
         }
      });
      postLoadingUnset();
      if (res) {
         setTriggerLead(!triggerLead);
      }
   };

   return (
      <div className="p-6 border mt-6 rounded-lg">
         <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Name</h4>
               <Input
                  placeholder="Enter your pic name here"
                  value={data.name}
                  onChange={(e) => {
                     setData({
                        ...data,
                        name: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Contact</h4>
               <Input
                  placeholder="Enter your pic contact here"
                  value={data.contact}
                  onChange={(e) => {
                     setData({
                        ...data,
                        contact: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Email</h4>
               <Input
                  placeholder="Enter your pic email here"
                  type="email"
                  value={data.email}
                  onChange={(e) => {
                     setData({
                        ...data,
                        email: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Job Position</h4>
               <Input
                  placeholder="Enter your job position here"
                  value={data.job_position}
                  onChange={(e) => {
                     setData({
                        ...data,
                        job_position: e.target.value
                     });
                  }}
               />
            </div>
         </div>
         <Separator className="my-6" />
         <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Name 2</h4>
               <Input
                  placeholder="Enter your pic name here"
                  value={data?.name_2 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        name_2: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Contact 2</h4>
               <Input
                  placeholder="Enter your pic contact here"
                  value={data?.contact_2 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        contact_2: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Email 2</h4>
               <Input
                  placeholder="Enter your pic email here"
                  type="email"
                  value={data?.email_2 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        email_2: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Job Position 2</h4>
               <Input
                  placeholder="Enter your job position here"
                  value={data?.job_position_2 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        job_position_2: e.target.value
                     });
                  }}
               />
            </div>
         </div>
         <Separator className="my-6" />
         <div className="grid md:grid-cols-2 grid-cols-1 gap-6">
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Name 3</h4>
               <Input
                  placeholder="Enter your pic name here"
                  value={data?.name_3 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        name_3: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Contact 3</h4>
               <Input
                  placeholder="Enter your pic contact here"
                  value={data?.contact_3 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        contact_3: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Email 3</h4>
               <Input
                  placeholder="Enter your pic email here"
                  type="email"
                  value={data?.email_3 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        email_3: e.target.value
                     });
                  }}
               />
            </div>
            <div className="flex flex-col gap-5">
               <h4 className="text-md ">Job Position 3</h4>
               <Input
                  placeholder="Enter your job position here"
                  value={data?.job_position_3 || ""}
                  onChange={(e) => {
                     setData({
                        ...data,
                        job_position_3: e.target.value
                     });
                  }}
               />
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
