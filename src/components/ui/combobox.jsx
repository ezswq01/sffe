import * as React from "react";
import {CaretSortIcon, CheckIcon} from "@radix-ui/react-icons";
import {cn} from "@/lib/utils";
import {Button} from "@/components/ui/button";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";

// prettier-ignore
export function Combobox({ placeholder = "Select Option", options = [], onChange = () => {}, value = "", disabled = false }) {
    const [open, setOpen] = React.useState(false);
    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    disabled={disabled}
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={`w-full justify-between font-normal ${
                        open ? "ring-1 ring-ring" : ""
                    } ${
                        value
                            ? "text-primary hover:text-primary hover:bg-white"
                            : "text-muted-foreground hover:text-muted-foreground hover:bg-white"
                    }`}
                >
                    {value ? options.find((item) => item.value === value)?.label : placeholder}
                    <CaretSortIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] max-h-[--radix-popover-content-available-height]">
                <Command>
                    <CommandInput placeholder={placeholder} className="h-9" />
                    <CommandEmpty>No item found.</CommandEmpty>
                    <CommandGroup>
                        <CommandList>
                            {options.map((item) => (
                                <CommandItem
                                    key={item.value} value={item.value}
                                    onSelect={() => {
                                        if (value === item.value) {
                                            setOpen(false);
                                            onChange(null);
                                            return;
                                        } else {
                                            setOpen(false);
                                            onChange(item.value);
                                        }
                                    }}
                                >
                                    {item.label}
                                    <CheckIcon
                                        className={cn(
                                            "ml-auto h-4 w-4",
                                            value === item.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandList>
                    </CommandGroup>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
