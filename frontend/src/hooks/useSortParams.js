import { useState, useCallback } from "react";

const DEFAULT_SORT = "date";
const DEFAULT_ORDER = "desc";

const readFromURL = () => {
    // read sort and order from URL query parameters
    const params = new URLSearchParams(window.location.search);
    return {
        sort: params.get("sort") || DEFAULT_SORT,
        order: params.get("order") || DEFAULT_ORDER,
    };
};

export const useSortParams = () => {
    const [sortParams, setSortParams] = useState(readFromURL);

    const updateSort = useCallback((sort, order) => {
        const params = new URLSearchParams(window.location.search);
        params.set('sort', sort);
        params.set('order', order);
        window.history.replaceState(null, '', `?${params.toString()}`);
        setSortParams({ sort, order });
    }, []);

    return { sortParams, updateSort };
};