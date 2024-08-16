import { Eye, Loader, Plus } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useLoading } from "@/store/global";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Separator } from "../ui/separator";
import { fetchApi } from "@/helpers/h";
import { useDataStore } from "@/store/data";
import moment from "moment";
import { cx } from "class-variance-authority";
import { InputFile } from "../ui/input-file";
import { useFetch } from "@/hooks/useFetch";
import { CustomSelect } from "../ui/custom-select";
import { serverDomain, toSelect } from "@/lib/utils";
import { useModal } from "@/store/modal";

export const LeadTabActivity =({ lead }) => {
    
    const params = useParams();
    const { open } = useModal();
    const { triggerLead, setTriggerLead } = useDataStore();
    const { postLoading, postLoadingSet, postLoadingUnset } = useLoading();

    const { data: types } = useFetch({
        url: "/activity-log-types/list",
        method: "GET",
    });        

    const [ data, setData ] = useState({
        file: lead.file || "",
        activity_log_type_id: lead.activity_log_type_id || "",
        message: lead.message || "",
        date: lead.date || "",
    });

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await fetchApi({
            url: "/leads/" + params.id + "/activity",
            method: "POST",
            data: data,
            contentType: "multipart/form-data"
        });
        postLoadingUnset();

        if (res) 
        setTriggerLead(!triggerLead);

        if (res) 
        setData({
            file: "",
            activity_log_type_id: "",
            message: "",
            date: "",
        });
    };
    
    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="flex flex-col gap-6">
                <div className="grid gap-5">
                    <h4 className="text-md">Type</h4>
                    <CustomSelect
                        options={toSelect(types)}
                        isClearable
                        placeholder="Select New Status"
                        menuPlacement="auto"
                        value={
                            types
                                ? toSelect(types)?.find((s) => {
                                    return s.value == data.activity_log_type_id;
                                })
                                : null
                        }
                        onChange={(v) => {
                            setData({
                                ...data,
                                activity_log_type_id: v?.value
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Date</h4>
                    <input
                        id="date"
                        type="date"
                        placeholder="From date"
                        className="w-fit bg-white outline-none"
                        value={
                            data.date ? (
                                moment(data.date).format("YYYY-MM-DD")
                            ) : ""
                        }
                        onChange={(e) => {
                            setData({
                                ...data,
                                date: new Date(e.target.value)
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">File</h4>
                    <InputFile 
                        onChange={(e) => {
                            setData({
                                ...data,
                                file: e.target.files[0]
                            });
                        }}
                    />
                </div>
                <div className="flex flex-col gap-5">
                    <h4 className="text-md ">Note</h4>
                    <Textarea 
                        placeholder="Enter your note here" 
                        value={data.message}
                        onChange={(e) => {
                            setData({
                                ...data,
                                message: e.target.value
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
            <Separator className="my-6" />
            <div className="flex flex-col gap-6">
                <div className={cx(
                    "pl-4 relative",
                    lead.activity_logs.length > 0 ? "border-l-[1px] border-primary" : ""
                )}>
                    {lead.activity_logs.length > 0 ? lead.activity_logs.map((log, index) => (
                        <div className="relative" key={index}>
                            <div 
                                className={
                                    cx(
                                        "absolute top-1 -left-5 h-2 bg-primary",
                                        "w-2",
                                        "rounded-full"
                                    )
                                }
                            />
                            <div className="flex flex-col gap-1 mb-8">
                                <p className="text-sm uppercase font-bold">{log.activity_log_type_id}</p>
                                <p className="text-sm text-gray-500">{moment(log.created_at).format("DD MMM YYYY HH:mm")}</p>
                                <p className="text-sm">{log.message}</p>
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
                                                            <p className="text-sm">{log.activity_log_type.name}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm uppercase font-bold">Created At</p>
                                                            <p className="text-sm">{moment(log.created_at).format("DD MMM YYYY HH:mm")}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm uppercase font-bold">Message</p>
                                                            <p className="text-sm">{log.message}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm uppercase font-bold">By</p>
                                                            <p className="text-sm">{log.user.name}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm uppercase font-bold">Evidence</p>
                                                            <a 
                                                                href={serverDomain() + "/storage/" + log.file} 
                                                                target="_blank" 
                                                                className="text-sm text-blue-500"
                                                            >
                                                                Download
                                                            </a>
                                                        </div>
                                                    </div>
                                                ),
                                                state: true,
                                                title: "Detail Logs",
                                                description: "",
                                                width: "768"
                                            })
                                        }}
                                    >
                                        <Eye className="w-3 h-3" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center text-gray-500">No activity log found</div>
                    )}
                </div>
            </div>
        </div>
    );
};
