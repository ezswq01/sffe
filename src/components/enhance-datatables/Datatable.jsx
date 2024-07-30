import DatatableHeader from "./DatatableHeader";
import DatatableFooter from "./DatatableFooter";
import DatatableBody from "./DatatableBody";

import { Fragment } from "react";
import { useEffect } from "react";
import { useDatatableState } from "./useDatatableState";
import { Loader } from "lucide-react";

// prettier-ignore
export default function Datatable({ columns, data: sourceData, noTruncate = false}) {

    const {
        data,
        setData,
        dataDisplay,
        setDataDisplay,
        dataDisplaySearch,
        setDataDisplaySearch,
        dataDisplayPage,
        setDataDisplayPage,
        dataDisplayLength,
        setDataDisplayLength,
        dataDisplayOrder,
        setDataDisplayOrder,
        main,
        resetDataDisplay,
    } = useDatatableState();
    
    useEffect(() => {setData(sourceData);}, [sourceData])
    useEffect(() => {
        main({
            source: sourceData,
            dataDisplayLength,
            dataDisplayPage,
            dataDisplaySearch,
            setData,
            setDataDisplay,
        });
    }, [dataDisplaySearch]);

    if (!sourceData) return <Loader className="w-14 h-14 animate-spin" />;
    
    return (
        <DatatableInit 
            columns={columns} 
            noTruncate={noTruncate}
            data={data}
            setData={setData}
            dataDisplay={dataDisplay}
            setDataDisplay={setDataDisplay}
            dataDisplaySearch={dataDisplaySearch}
            setDataDisplaySearch={setDataDisplaySearch}
            dataDisplayPage={dataDisplayPage}
            setDataDisplayPage={setDataDisplayPage}
            dataDisplayLength={dataDisplayLength}
            setDataDisplayLength={setDataDisplayLength}
            dataDisplayOrder={dataDisplayOrder}
            setDataDisplayOrder={setDataDisplayOrder}
            main={main}
            resetDataDisplay={resetDataDisplay}
        />
    );
}

// prettier-ignore
export function DatatableInit({ 
    columns, 
    noTruncate,
    data: tableData,
    setData,
    dataDisplay,
    setDataDisplay,
    dataDisplaySearch,
    setDataDisplaySearch,
    dataDisplayPage,
    setDataDisplayPage,
    dataDisplayLength,
    setDataDisplayLength,
    dataDisplayOrder,
    setDataDisplayOrder,
    main,
    resetDataDisplay,
}) {
    useEffect(() => {
        resetDataDisplay({
            setDataDisplay,
            dataDisplayLength,
            dataDisplayPage,
            data: tableData,
        });
    }, [tableData]);

    useEffect(() => {
        main({
            source: tableData,
            dataDisplayLength,
            dataDisplayPage,
            dataDisplaySearch,
            setData,
            setDataDisplay,
        });
    }, [dataDisplayPage,dataDisplayLength]);

    return (
        <div>
                <Fragment>
                    <DatatableHeader 
                        sourceData={tableData}
                        columns={columns}
                        dataDisplayLength={dataDisplayLength}
                        setDataDisplayLength={setDataDisplayLength}
                        dataDisplayPage={dataDisplayPage}
                        setDataDisplayPage={setDataDisplayPage}
                        dataDisplaySearch={dataDisplaySearch}
                        setDataDisplaySearch={setDataDisplaySearch}
                    />
                        {tableData.length == 0 ? (
                            <div className="text-neutral-60 italic h-200 flex items-center justify-center">
                                No data available
                            </div>
                        ) : (
                            <div className="bg-neutral-10 w-full mb-16 rounded-6">
                                <div className="overflow-x-auto w-full">
                                    <DatatableBody 
                                        columns={columns} 
                                        noTruncate={noTruncate}
                                        data={tableData}
                                        setData={setData}
                                        dataDisplay={dataDisplay}
                                        dataDisplayOrder={dataDisplayOrder}
                                        setDataDisplayOrder={setDataDisplayOrder}
                                    />
                                </div>
                            </div>
                        )}
                    <DatatableFooter 
                        dataDisplayLength={dataDisplayLength}
                        dataDisplayPage={dataDisplayPage}
                        dataDisplay={dataDisplay}
                        data={tableData}
                        setDataDisplayPage={setDataDisplayPage}
                    />
                </Fragment>
        </div>
    );
}
