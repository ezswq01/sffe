import { fetchApi } from "@/helpers/h";
import { Link } from "react-router-dom";
import { useDatatableAsync } from "@/components/ui/datatable-async";
import { Eye, Menu, PenSquare, Trash2 } from "lucide-react";
import { 
    DropdownMenu, 
    DropdownMenuTrigger, 
    DropdownMenuContent,  
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuItem
} from "@/components/ui/dropdown-menu";

export const UserAction = ({ data }) => {

    const { refreshDatatable } = useDatatableAsync();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <span className="leading-16">
                    <Menu size="16" />
                </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Action</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <Link 
                        to={"/admin/user/" + data.id}
                        className="flex gap-[8px] items-center w-full"
                    >
                        <Eye size="16" />
                        Summary
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Link 
                        to={"/admin/user/" + data.id + "/edit"}
                        className="flex gap-[8px] items-center w-full"
                    >
                        <PenSquare size="16" />
                        Edit
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <button 
                        className="flex gap-[8px] items-center w-full text-destructive"
                        onClick={async () => {
                            if (!confirm("Are you sure you want to delete this user?")) return;
                            const res = await fetchApi({
                                url: "/users/" + data.id,
                                method: "DELETE",
                            });
                            if (res) refreshDatatable();
                        }}
                    >
                        <Trash2 size="16" />
                        Delete
                    </button>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};
