import { useEffect, useState, useCallback } from "react";
import { getComments } from "../api/comments";

export const useComments = ({ sort, order } = {}) => {
    const [comments, setComments] = useState([]);   
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchComments = useCallback(async () => {
        try {
            const data = await getComments({ sort, order });
            setComments(data);
            setError(null); 
        } catch (err) {
            setError(err.message || "An error occurred while fetching comments.");
        } finally {
            setLoading(false);
        }
    }, [sort, order]);

    useEffect(() => {
        fetchComments();
    }, [fetchComments]);

    return { comments, loading, error, fetchComments };
};