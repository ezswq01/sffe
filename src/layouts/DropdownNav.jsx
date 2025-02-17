import {DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem} from "@/components/ui/dropdown-menu";
import {cx} from "class-variance-authority";
import {Link} from "react-router-dom";
import {Fragment, useState} from "react";

export function DropdownNav({item}) {
	const [dropdownOpen, setDropdownOpen] = useState(false);
	return (
		<DropdownMenu open={dropdownOpen} onOpenChange={() => setDropdownOpen(prev => !prev)}>
			<DropdownMenuTrigger
				className={
					item.isShow
						? "lg:block hidden relative group"
						: "hidden"
				}
			>
				<span
					className={cx(
						"text-muted-foreground hover:text-foreground",
						"whitespace-nowrap",
						"flex gap-2 items-center"
					)}
				>
					<span>{item.icon}</span>
					{item.title}
					<div
						className={cx(
							"absolute bottom-0 left-0 w-0 h-[1px]",
							"bg-muted-foreground group-hover:w-full",
							"transition-all duration-300",
						)}
					/>
				</span>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				{item.children.map((child, index) => (
					<Fragment key={index}>
						{child.isShow && (
							<DropdownMenuItem key={index} onClick={() => setDropdownOpen(prev => !prev)}>
								{!child.element ? (
									<Link
										to={child.link}
										className="flex gap-[8px] items-center w-full"
									>
										{child.title}
									</Link>
								) : (
									<>{child.element}</>
								)}
							</DropdownMenuItem>
						)}
					</Fragment>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}