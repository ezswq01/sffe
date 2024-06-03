import moment from "moment";

import {Fragment} from "react";
import {BreadcrumbIo} from "@/components/ui/breadcrumb-io";
import {useBreadcrumb} from "@/store/breadcrumb";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {rupiah} from "@/lib/utils";
import {Link, useParams} from "react-router-dom";
import {Plus, Trash2} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Separator} from "@/components/ui/separator";
import {Textarea} from "@/components/ui/textarea";

export const LeadShow = () => {
    const breadcrumb = useBreadcrumb((state) => state.leadShow);
    const params = useParams();

    return (
        <Fragment>
            <BreadcrumbIo breadcrumbs={breadcrumb(params.id)} />
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8 bg-white p-4 rounded-lg">
                    <Tabs defaultValue="lead">
                        <TabsList className="grid w-full grid-cols-7">
                            <TabsTrigger value="lead">
                                <span className="font-medium">Lead</span>
                            </TabsTrigger>
                            <TabsTrigger value="address">
                                <span className="font-medium">Address</span>
                            </TabsTrigger>
                            <TabsTrigger value="pic">
                                <span className="font-medium">PIC</span>
                            </TabsTrigger>
                            <TabsTrigger value="information">
                                <span className="font-medium">Information</span>
                            </TabsTrigger>
                            <TabsTrigger value="myNotes">
                                <span className="font-medium">My Notes</span>
                            </TabsTrigger>
                            <TabsTrigger value="servicePrice">
                                <span className="font-medium">Service Price</span>
                            </TabsTrigger>
                            <TabsTrigger value="log">
                                <span className="font-medium">Log</span>
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="lead">
                            <div className="p-6 border mt-6 rounded-lg">
                                <div className="flex flex-col gap-5">
                                    <h5 className="text-2xl font-bold">Mobile Development</h5>
                                </div>
                                <Separator className="my-4" />
                                <div className="flex flex-col gap-5">
                                    <h4 className="text-md font-bold">Description</h4>
                                    <p className="text-sm text-muted-foreground">Mobile App with Flutter framework</p>
                                </div>
                                <Separator className="my-4" />
                                <div className="flex flex-col gap-5">
                                    <h4 className="text-md font-bold">File Attachments</h4>
                                    <div className="text-sm text-muted-foreground flex gap-1">No file uploaded yet</div>
                                    <div>
                                        <Button
                                            className="flex gap-2"
                                            variant="outline"
                                        >
                                            <Plus
                                                className="w-3 h-3"
                                                strokeWidth="4"
                                            />
                                            Add New
                                        </Button>
                                    </div>
                                </div>
                                <Separator className="my-4" />
                                <div className="flex flex-col gap-5">
                                    <h4 className="text-md font-bold">Comments</h4>
                                    <Textarea placeholder="Enter your comments here" />
                                </div>
                                <Separator className="my-4" />
                                <div className="flex justify-end">
                                    <Button className="flex gap-2">
                                        <Plus
                                            className="w-3 h-3"
                                            strokeWidth="4"
                                        />
                                        Save
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
                <div className="col-span-4 bg-white p-4 rounded-lg">
                    <div className="grid gap-5">
                        <AssignedUsers />
                        <Details />
                        <Information />
                    </div>
                </div>
            </div>
        </Fragment>
    );

    function AssignedUsers() {
        return (
            <div className="flex flex-col gap-2">
                <h4 className="text-md font-bold">Assigned Users</h4>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center flex-wrap gap-2 capitalize">
                        <div className="text-sm text-blue-400 px-2 py-1 border-dashed border border-primary border-[1px] bg-white rounded-md flex gap-4 items-center">
                            <Link>Giofadhil</Link>
                            <button className="text-destructive">
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="text-sm text-blue-400 px-2 py-1 border-dashed border border-primary border-[1px] bg-white rounded-md flex gap-4 items-center">
                            <Link>Dafa</Link>
                            <button className="text-destructive">
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="text-sm text-blue-400 px-2 py-1 border-dashed border border-primary border-[1px] bg-white rounded-md flex gap-4 items-center">
                            <Link>Mr. Elan</Link>
                            <button className="text-destructive">
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="text-sm text-blue-400 px-2 py-1 border-dashed border border-primary border-[1px] bg-white rounded-md flex gap-4 items-center">
                            <button className="text-destructive">
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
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

    function Information() {
        return (
            <div className="flex flex-col gap-2">
                <h4 className="text-md font-bold">Information</h4>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Lead ID</div>
                    </div>
                    <div className="font-bold text-sm">{params.id}</div>
                </div>
                <div className="px-3 py-2 rounded-md bg-muted flex justify-between items-center gap-3">
                    <div className="flex items-center">
                        <div className="font-medium text-sm">Created By</div>
                    </div>
                    <div className="font-bold text-sm">{params.id}</div>
                </div>
            </div>
        );
    }
};
