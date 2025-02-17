import {Link} from "react-router-dom";
import {useDatatableAsync} from "@/components/ui/datatable-async";
import {Menu, PenSquare} from "lucide-react";
import {is, isAllowedTo} from "@/helpers/h";
import {
	DropdownMenu,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuItem
} from "@/components/ui/dropdown-menu";

export const SalesBudgetAction = ({data, year}) => {
	const {refreshDatatable} = useDatatableAsync();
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
					{(
						isAllowedTo("EDIT_SALES_BUDGET") ||
						is('admin') ||
						is('business_development_and_commercial_director') ||
						is('head_of_business_development')
					) && (
							<Link
								className="flex gap-[8px] items-center w-full"
								to={"/admin/sales-budget/" + data.id + "/edit?year=" + year}
							>
								<PenSquare size="16" />
								Edit
							</Link>
						)}
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
