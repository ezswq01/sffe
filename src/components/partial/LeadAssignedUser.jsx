import {useModal} from "@/store/modal";
import {Loader, Plus, Trash2} from "lucide-react";
import {Link} from "react-router-dom";
import {Label} from "../ui/label";
import {Combobox} from "../ui/combobox";
import {toSelect} from "@/lib/utils";
import {useUser} from "@/store/user";
import {useFetch} from "@/hooks/useFetch";
import {useState} from "react";
import {Button} from "../ui/button";
import {cx} from "class-variance-authority";
import {useLoading} from "@/store/global";
import {useLead} from "@/store/lead";

export function LeadAssignedUser() {
    const open = useModal((state) => state.open);
    return (
        <div className="flex flex-col gap-2">
            <h4 className="text-md font-bold">Assigned Users</h4>
            <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                <div className="flex items-center flex-wrap gap-2 capitalize">
                    <div
                        className={cx(
                            "text-sm text-blue-400 px-2 py-1",
                            "border border-primary border-[1px]",
                            "bg-primary text-white rounded-md flex gap-4 items-center"
                        )}
                    >
                        <Link>Giofadhil</Link>
                        <button className="text-destructive">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                    <div
                        className={cx(
                            "text-sm text-blue-400 px-2 py-1",
                            "border border-primary border-[1px]",
                            "bg-primary text-white rounded-md flex gap-4 items-center"
                        )}
                    >
                        <Link>Dafa</Link>
                        <button className="text-destructive">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                    <div
                        className={cx(
                            "text-sm text-blue-400 px-2 py-1",
                            "border border-primary border-[1px]",
                            "bg-primary text-white rounded-md flex gap-4 items-center"
                        )}
                    >
                        <Link>Mr. Elan</Link>
                        <button className="text-destructive">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                    <div
                        className={cx(
                            "text-sm text-blue-400 px-2 py-1",
                            "border border-primary border-[1px]",
                            "bg-primary text-white rounded-md flex gap-4 items-center"
                        )}
                    >
                        <button
                            className="text-destructive"
                            onClick={(e) => {
                                open({
                                    title: "Assign User",
                                    description: "Assign a user to this lead",
                                    html: <AddUserForm />,
                                    state: true,
                                    width: "600"
                                });
                            }}
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function AddUserForm() {
    const [data, setData] = useState({user_id: ""});

    const postLoading = useLoading((state) => state.postLoading);
    const postLoadingSet = useLoading((state) => state.postLoadingSet);
    const postLoadingUnset = useLoading((state) => state.postLoadingUnset);

    const user = useUser((state) => state.data);
    const getUser = useUser((state) => state.get);
    const storeAssignUser = useLead((state) => state.storeAssignUser);
    const close = useModal((state) => state.close);

    useFetch({
        fetchFunction: getUser,
        dep: []
    });
    
    if (!user) return <Loader className="animate-spin w-4 h-4" />;

    const handleSubmit = async () => {
        postLoadingSet();
        const res = await storeAssignUser({
            data: data
        });
        postLoadingUnset();
        if (res) close();
    };

    return (
        <div className="grid gap-4">
            <Combobox
                placeholder="Select User"
                value={data?.user_id || ""}
                options={toSelect(user)}
                onChange={(value) => {
                    setData({
                        ...data,
                        user_id: value
                    });
                }}
            />
            <Button
                onClick={handleSubmit}
                disabled={postLoading}
            >
                {postLoading 
                    ? <Loader className="animate-spin w-5 h-5" /> 
                    : "Assign"}
            </Button>
        </div>
    );
}
