import { useState } from "react";


export const useDatatableState = () => {
    const [ data, setData ] = useState([]);
    const [ dataDisplay, setDataDisplay ] = useState([]);
    const [ dataDisplaySearch, setDataDisplaySearch ] = useState("");
    const [ dataDisplayPage, setDataDisplayPage ] = useState(1);
    const [ dataDisplayLength, setDataDisplayLength ] = useState(5);
    const [ dataDisplayOrder, setDataDisplayOrder ] = useState("ASC");

    const main = ({
        source,
        dataDisplayLength,
        dataDisplayPage,
        dataDisplaySearch,
        setData,
        setDataDisplay,
    }) => {
        const displayPageMin = parseInt(dataDisplayPage) - 1;
        const displayPage = parseInt(dataDisplayPage);
        const displayLength = parseInt(dataDisplayLength);
        let result = 
            source
                .filter((obj) => {
                    return Object.values(obj).find((val) => {
                        if (dataDisplaySearch == "") return true;
                        const result = typeof val == "string" 
                            ? val
                                .toLowerCase()
                                .includes(dataDisplaySearch.toLowerCase())
                            : val  
                                ?.toString()
                                ?.toLowerCase()
                                ?.includes(dataDisplaySearch.toLowerCase());
                        return result;
                    }) != undefined;
                })
                .slice(
                    displayPageMin * displayLength, 
                    displayPage * displayLength
                );
        setData(dataDisplaySearch == "" ? source : result);
        setDataDisplay(result);
    }
    
    const resetDataDisplay = ({
        setDataDisplay,
        dataDisplayLength,
        dataDisplayPage,
        data,
    }) => {
        const display = dataDisplayPage - 1;
        const v = data.slice(display * dataDisplayLength, dataDisplayPage * dataDisplayLength);
        setDataDisplay(v);
    }

    return {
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
    };
}