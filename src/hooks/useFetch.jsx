import axios from "axios"
import toast from "react-hot-toast"

import { useEffect, useState } from "react"
import { fetchApi } from "@/helpers/h"

// custom hooks for fetching data
export const useFetch = ({
    url = "",
    method = "GET",
    dataPost = {},
    dep = [],
    accept = "application/json",
    contentType = "application/json",
    dataKey = (res) => res?.data?.data || "",
    f = (res) => res,
    rf = (res) => res,
    condition = true
}, onLoad = () => {}) => {
    const [data, setData] = useState(null)
    useEffect(() => {
        rf();
        if (condition == "" || condition == undefined || condition == null) return;
        setData(null);
        const cancelToken = axios.CancelToken.source()
        const tryFetch = async () => {
            try {
                const res = await fetchApi({
                    url: url,
                    method: method,
                    data: dataPost,
                    accept: accept,
                    contentType: contentType,
                    cancelToken: cancelToken.token
                })
                f(dataKey(res));
                setData(dataKey(res));
                onLoad(dataKey(res));
            } catch (error) {
                console.log(error);
                toast.error("Server error. Please contact your admin.");
            }
        }
        tryFetch();
        return () => cancelToken.cancel();
    }, dep)

    return {
        data: data,
        setData: setData
    };
}


// useeffect
export const useF = ({
    f = () => {},
    dep = []
}) => {
    useEffect(() => {
        f();
    }, dep)
}