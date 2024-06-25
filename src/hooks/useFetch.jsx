import axios from "axios";
import { useEffect, useState } from "react";

export const useFetch = ({
    fetchFunction,
    dep = [],
    additionalParams = {}
}) => {
    useEffect(() => {
        const cancelToken = axios.CancelToken.source();
        fetchFunction({
            ...additionalParams,
            cancelToken: cancelToken.token
        });
        return () => {
            cancelToken.cancel();
        };
    }, [...dep]);
};

export const useInitFunction = ({
    f,
    dep = []
}) => {
    useEffect(() => {
        f();
    }, [...dep]);
}