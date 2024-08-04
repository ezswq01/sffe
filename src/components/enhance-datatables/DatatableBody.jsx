
const handleSort = ({
    accessor,
    data,
    dataDisplayOrder,
    setData,
    setDataDisplayOrder,
}) => {
    if (!accessor) return false;
    if (dataDisplayOrder == "ASC") {
        const sorted = [...data].sort((a, b) => {
            let before = ""; let after = "";
            typeof a[accessor] == "string" 
            ? before = a[accessor].toLowerCase() 
            : before = a[accessor];
            typeof b[accessor] == "string" 
            ? after = b[accessor].toLowerCase() 
            : after = b[accessor];
            return before > after ? 1 : -1;
        });
        setData(sorted); setDataDisplayOrder("DESC");
    }
    if (dataDisplayOrder == "DESC") {
        const sorted = [...data].sort((a, b) => {
            let before = ""; let after = "";
            typeof a[accessor] == "string" 
            ? before = a[accessor].toLowerCase() 
            : before = a[accessor];
            typeof b[accessor] == "string" 
            ? after = b[accessor].toLowerCase() 
            : after = b[accessor];
            return before < after ? 1 : -1;
        });
        setData(sorted); setDataDisplayOrder("ASC");
    }
}

// prettier-ignore
export default function DatatableBody({ 
    columns, 
    noTruncate,
    data,
    setData,
    dataDisplayOrder,
    setDataDisplayOrder,
    dataDisplay,
 }) {
    return (
        <table className={`border-collapse border border-neutral-20 w-full ${noTruncate 
                    ? "table-auto whitespace-nowrap" 
                    : "table-auto md:table-fixed"}
        `}>
            <thead>
                <tr className="bg-neutral-20">
                    {columns.map((column, index) => (
                        <th 
                            className="text-left px-5 py-3 font-medium text-neutral-60 border-b border-neutral-20"
                            key={index} 
                            onClick={() => {
                                handleSort({
                                    accessor: column.accessor,
                                    data: data,
                                    dataDisplayOrder: dataDisplayOrder,
                                    setData: setData,
                                    setDataDisplayOrder: setDataDisplayOrder,
                                });
                            }}
                        >
                            <div 
                                className={
                                    noTruncate 
                                    ? "whitespace-nowrap" 
                                    : "whitespace-nowrap truncate"
                                }
                            >
                                    {column.header}
                            </div>
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {dataDisplay.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                        {columns.map((column, columnIndex) => (
                            <td 
                                key={columnIndex} title={row[column.accessor]}
                                className="border-b border-neutral-20 px-5 py-3"
                            >
                                <div>
                                    {column.cell ? column.cell(row) : row[column.accessor]}
                                </div>
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
