import axios from 'axios';
import { useEffect, useState } from 'react';
import { cx } from 'class-variance-authority';
import { fetchApi, accKey } from '@/helpers/h';
import { ChevronLeft, ChevronRight, Loader } from 'lucide-react';
import { create } from 'zustand';

const initFilter = {
    page: 1,
    per_page: 10,
    last_page: 1,
    search: "",
    sort: "",
    order: "",
    paginate: true
}

export const useDatatableAsync = create((set, get) => {
    return {
        datatableKey: 1,
        setDatatableKey: (key) => set({ datatableKey: key }),
        refreshDatatable: () => set({ datatableKey: get().datatableKey + 1 }),
    }
})

export const DatatableAsync = (props) => {
    const { datatableKey } = useDatatableAsync();
    const [ tableData, setTableData ] = useState(false);
    const [ loading, setLoading ] = useState(false);
    const [ filter, setFilter ] = useState(initFilter);
    const { url, columns, headerContent, dataAccessor, tableLayout = "auto" } = props;

    const resetStore = () => {
        setFilter(initFilter);
        setTableData(false);
    }

    const handleFetch = async ({ cancelToken = null }) => {
        setLoading(true);
        const mark = url.indexOf("?") > -1 ? "&" : "?";
        const res = await fetchApi({
            url: url + mark + new URLSearchParams(filter).toString(),
            method: "GET",
            cancelToken: cancelToken,
        });
        setTableData(res.data.data);
        setFilter({
            ...filter,
            last_page: res.data.data.meta.last_page,
            page: res.data.data.meta.current_page
        })
        setLoading(false);
    }

    useEffect(() => {
        handleFetch({});
    }, [filter.page, url])

    useEffect(() => {

        // RESET
        resetStore();

        // INIT FETCH
        const cancelToken = axios.CancelToken.source();
        async function fetch() {
            await handleFetch({
                cancelToken: cancelToken.token
            });
        }
        fetch();
        return () => cancelToken.cancel();

    }, [datatableKey]);

    if (!tableData || loading) return (
        <Loader className="w-3 h-3 animate-spin" />
    );

    return (
        <>
            <div className="bg-white">
                {headerContent}
                <div className="w-full overflow-x-auto">
                    <table 
                        className={cx(
                            "w-full uppercase border-seperate border",
                            tableLayout === "fixed" ? "lg:table-fixed table-auto" : "table-auto"
                        )}
                    >
                        <thead>
                            <tr>
                                {columns.map((c) => (
                                    <th 
                                        key={c.accessor}
                                        className={cx(
                                            "text-start p-3 border text-sm",
                                        )}
                                    >
                                        {c.header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {dataAccessor(tableData)?.data?.length > 0 ?
                                dataAccessor(tableData)?.data?.map((d, k) => {
                                    return (
                                        <tr key={k}>
                                            {columns.map((c) => (
                                                <td key={c.accessor} className="border p-3 text-sm">
                                                    <div 
                                                        className="truncate" 
                                                        title={accKey(d, c.accessor)}
                                                    >
                                                        {c.content ? (
                                                            c.content(d)
                                                        ) : (
                                                            accKey(d, c.accessor)
                                                        )}
                                                    </div>
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                }) : (
                                    <tr>
                                        <td colSpan={columns.length} className="text-center p-[24px]">
                                            No data available
                                        </td>
                                    </tr>
                                )}
                        </tbody>
                    </table>
                </div>
                <div className="w-full oveflow-x-auto mt-[24px]">
                    <div className="flex flex-col md:flex-row items-center gap-[24px] justify-between">
                        <div className="flex items-center gap-[8px]">
                            <span className="text-[16px]">Displaying page</span>
                            <input 
                                type="text"
                                onBlur={() => handleFetch({})}
                                value={filter.page}
                                className={cx(
                                    "input-text !outline-none h-[40px] w-[60px]",
                                    "p-[8px] rounded-[4px]",
                                    "border border-blue-500",
                                )}
                                onChange={(e) => {
                                    setFilter({
                                        ...filter,
                                        page: e.target.value
                                    });
                                }}
                            />
                            <span className="mr-auto">
                                of total {filter.last_page} page
                            </span>
                        </div>
                        <div className="flex items-center gap-[8px]">
                            <button 
                                onClick={() => {
                                    setFilter({
                                        ...filter,
                                        page: parseInt(filter.page) - 1
                                    });
                                }}
                                disabled={filter.page == 1}
                                className={cx(
                                    "w-[40px] h-[40px] flex items-center rounded-[4px]",
                                    "justify-center border border-blue-500 text-blue-500",
                                    "transition-all duration-200 ease-in-out",
                                    filter.page == 1 
                                        ? "text-gray-500 border-gray-500 cursor-not-allowed"
                                        : "hover:bg-blue-500 hover:text-white",
                                )}
                            >
                                <ChevronLeft
                                    className="w-[24px] h-[24px]"
                                />
                            </button>
                            <button 
                                onClick={() => {
                                    setFilter({
                                        ...filter,
                                        page: parseInt(filter.page) + 1
                                    });
                                }}
                                disabled={filter.last_page == filter.page}
                                className={cx(
                                    "w-[40px] h-[40px] flex items-center rounded-[4px]",
                                    "justify-center border border-blue-500 text-blue-500",
                                    "transition-all duration-200 ease-in-out",
                                    filter.last_page == filter.page
                                        ? "text-gray-500 border-gray-500 cursor-not-allowed"
                                        : "hover:bg-blue-500 hover:text-white",
                                )}
                            >
                                <ChevronRight
                                    className="w-[24px] h-[24px]"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}