import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rupiah } from "@/lib/utils";
import moment from "moment";

export const KanbanModal = ({ leadId }) => {
    return (
        <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8">
                <Tabs defaultValue="lead">
                    <TabsList className="grid w-full grid-cols-7">
                        <TabsTrigger value="lead">Lead</TabsTrigger>
                        <TabsTrigger value="address">Address</TabsTrigger>
                        <TabsTrigger value="pic">PIC</TabsTrigger>
                        <TabsTrigger value="information">Information</TabsTrigger>
                        <TabsTrigger value="myNotes">My Notes</TabsTrigger>
                        <TabsTrigger value="servicePrice">Service Price</TabsTrigger>
                        <TabsTrigger value="log">Log</TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>
            <div className="col-span-4 bg-muted/40 p-4 rounded-lg">
                <div className="grid gap-5">
                    <Details />
                </div>
            </div>
        </div>
    );

    function AssignedUsers() {
        return (
            <div className="flex flex-col gap-2">
                <h4 className="text-md font-bold">Assigned Users</h4>
            </div>
        );
    }

    function Details() {
        return (
            <div className="flex flex-col gap-2">
                <h4 className="text-md font-bold">Details</h4>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Value</div>
                    </div>
                    <div className="font-bold text-sm">{rupiah(Math.floor(Math.random() * 8000000))}</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Status</div>
                    </div>
                    <div className="font-bold text-sm">New</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Published on</div>
                    </div>
                    <div className="font-bold text-sm">{moment().format("ddd, MMM YYYY")}</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Category</div>
                    </div>
                    <div className="font-bold text-sm">Mining</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Contacted</div>
                    </div>
                    <div className="font-bold text-sm">--</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Telephone</div>
                    </div>
                    <div className="font-bold text-sm">--</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Email</div>
                    </div>
                    <div className="font-bold text-sm">--</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Source</div>
                    </div>
                    <div className="font-bold text-sm">--</div>
                </div>
            </div>
        );
    }

    function Information() {}
};
