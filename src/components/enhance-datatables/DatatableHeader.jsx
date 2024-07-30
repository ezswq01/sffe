import Cookies from "js-cookie";

import { Search } from "lucide-react";
import { CustomSelect } from "../ui/custom-select";
import { DownloadButtonExcel } from "../ui/download-button-excel";

const options = [
    { value: 5, label: "5" },
    { value: 10, label: "10" },
    { value: 25, label: "25" },
    { value: 50, label: "50" }
];

export default function DatatableHeader({
    setDataDisplayLength,
    dataDisplayLength,
    setDataDisplayPage,
    setDataDisplaySearch,
    dataDisplaySearch,
    sourceData,
    columns
}) {
    const colExport = columns;
    const arrExport = [];
    sourceData.map((i) => {
        const obj = {};
        Object.values(colExport).map((v) => {
            const accessor = v.accessor;
            const header = v.header;
            obj[accessor] = i[accessor];
        })
        arrExport.push(obj);
    })
    return (
        <div className="flex flex-col md:flex-row gap-2 items-start md:items-center mb-3">
            <div className="flex flex-col md:flex-row gap-3 font-medium text-neutral-60 text-sm md:items-center w-full">
                <div className="w-[69px]">
                    <CustomSelect
                        className="!min-w-[150px]"
                        isClearable={false}
                        options={options}
                        value={options.find((obj) => obj.value == dataDisplayLength)}
                        onChange={(e) => {
                            setDataDisplayLength(e.value);
                            Cookies.set("dataDisplayLength", e.value, {
                                expires: 90
                            });
                        }}
                    />
                </div>
                <div className="md:ms-auto">
                    <DownloadButtonExcel data={arrExport} columns={colExport} filename="data" />
                </div>
                <div className="w-fit flex items-center gap-1 border px-3 py-1">
                    <input
                        onChange={(e) => {
                            setDataDisplayPage(1);
                            setDataDisplaySearch(e.target.value);
                        }}
                        value={dataDisplaySearch}
                        type="search"
                        className="text-sm focus:outline-none placeholder:text-neutral-60 w-full md:w-fit"
                        placeholder="Search"
                    />
                    <Search className="w-4 h-4" />
                </div>
            </div>
        </div>
    );
}
