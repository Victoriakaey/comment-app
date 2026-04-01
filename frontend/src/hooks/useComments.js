import { useEffect, useState } from "react";
import { getComments } from "../api/comments";

export const useComments = () => {
    const [comments, setComments] = useState([]);   
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchComments = async () => {
        try {
            // setLoading(true);
            const data = await getComments();
            setComments(data);
            setError(null); 
        } catch (err) {
            setError(err.message || "An error occurred while fetching comments.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComments();
    }, []);

    return { comments, loading, error, fetchComments };
};