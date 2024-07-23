import { Button } from "@/components/ui/button";
import { Loader } from "lucide-react";
import { fetchApi, is } from "@/helpers/h";
import { useLoading } from "@/store/global";
import { useModal } from "@/store/modal";
import toast from "react-hot-toast";

export const KanbanDeleteLead = ({id}) => {
    const {open, close} = useModal();
    const {loading, loadingSet, loadingUnset} = useLoading();

    return (
        <div className="flex md:justify-between gap-4">
            <Button
                variant="outline"
                onClick={() => {
                    close();
                }}
            >
                Cancel
            </Button>
            <Button
                disabled={loading}
                variant="destructive"
                onClick={async () => {
                    if (
                        !is('admin')                                         &&
                        !is('head_of_business_development')                  &&
                        !is('business_development_and_commercial_director')
                    ) {
                        return toast("You are not allowed to perform this action");
                    }
                    loadingSet();
                    const res = await fetchApi({
                        url: "/leads/" + id,
                        method: "DELETE"
                    });
                    loadingUnset();
                    if (res) close();
                    window.location.reload();
                }}
            >
                {loading ? <Loader className="animate-spin w-3 h-3" /> : "Delete"}
            </Button>
        </div>
    );
};
