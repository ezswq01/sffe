import { useEffect, useState } from "react";

export const useFetch = (fetchFunction, dep = []) => {
    const fetch = () => {fetchFunction();};
    useEffect(fetch, [...dep]);
};