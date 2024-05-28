import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
export function SelectIo({ value, onValueChange, options }) {
    return (
        <Select onValueChange={onValueChange} value={value}>
            <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Categories</SelectLabel>
                    {options &&
                        options.map((option, k) => {
                            return (
                                <SelectItem key={k} value={option.value.toString()}>
                                    {option.label}
                                </SelectItem>
                            );
                        })}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
