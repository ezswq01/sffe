import {Loader, Plus} from "lucide-react";
import {Textarea} from "../ui/textarea";
import {Button} from "../ui/button";
import {useLoading} from "@/store/global";
import {useLead} from "@/store/lead";
import {useState} from "react";
import {useParams} from "react-router-dom";
import {Separator} from "../ui/separator";
import {Input} from "../ui/input";

export const LeadTabLead = () => {
    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);
    const updateLead = useLead((state) => state.updateLead);
    const params = useParams();
    const detail = useLead((state) => state.detail);

    const [data, setData] = useState({
        description: detail.description || "",
        comments: detail.comments || "",
        files: detail.files || []
    });

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await updateLead(params.id, data);
        postLoadingUnset();
    };

    return (
        <div className="p-6 border mt-6 rounded-lg">
            <div className="flex flex-col gap-5">
                <h5 className="text-2xl font-bold">Mobile Development</h5>
            </div>
            <Separator className="my-4" />
            <div className="flex flex-col gap-5">
                <h4 className="text-md font-bold">Description</h4>
                <Textarea
                    value={data.description}
                    onChange={(e) => setData({...data, description: e.target.value})}
                    placeholder="Enter your description here"
                />
            </div>
            <Separator className="my-4" />
            <div className="flex flex-col gap-5">
                <h4 className="text-md font-bold">File Attachments</h4>
                <div className="text-sm text-muted-foreground flex gap-1">No file uploaded yet</div>
                <div className="flex">
                    <Input
                        className="max-w-[300px]"
                        id="picture"
                        type="file"
                    />
                </div>
            </div>
            <Separator className="my-4" />
            <div className="flex flex-col gap-5">
                <h4 className="text-md font-bold">Comments</h4>
                <Textarea placeholder="Enter your comments here" />
            </div>
            <Separator className="my-4" />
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
