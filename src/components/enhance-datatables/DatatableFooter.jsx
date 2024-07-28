import { ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "../ui/input";


export default function DatatableFooter({
    dataDisplayLength = 5,
    dataDisplayPage = 1,
    dataDisplay,
    data,
    setDataDisplayPage,
}) {
    return (
        <div className="flex flex-col lg:flex-row gap-2 items-start lg:items-center justify-between text-neutral-60 text-3">
            <div className="">
                Showing {dataDisplayLength * dataDisplayPage - (dataDisplayLength - 1)} to{" "}
                {(dataDisplayPage - 1) * dataDisplayLength + dataDisplay.length} of{" "}
                {data.length} results
            </div>
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={() => {
                        setDataDisplayPage(1);
                    }}>
                    <ChevronLeft />
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setDataDisplayPage(dataDisplayPage > 1 ? dataDisplayPage - 1 : 1);
                    }}
                    className="flex gap-2 items-center">
                    <span>Previous</span>
                </button>
                <Input
                    type="number"
                    className="w-16"
                    value={dataDisplayPage}
                    onChange={(e) => {
                        setDataDisplayPage(e.target.value);
                    }}
                />
                <button
                    onClick={() => {
                        if (
                            dataDisplayPage < Math.ceil(data.length / dataDisplayLength)
                        ) {
                            setDataDisplayPage(dataDisplayPage + 1);
                        }
                    }}
                    type="button"
                    className="flex gap-2 items-center">
                    <span>Next</span>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setDataDisplayPage(Math.ceil(data.length / dataDisplayLength));
                    }}>
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
}
