import { useState } from "react";
import { createComment } from "../api/comments";
import Button from "./common/Button";

const AddCommentForm = ({ onCommentAdded }) => {
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) {
            setError("Comment cannot be empty.");
            return;
        }

        try {
            setSubmitting(true);
            await createComment({ text: content.trim() });
            await onCommentAdded();
            setContent("");
            setError(null);
        } catch (err) {
            setError(err.message || "An error occurred while adding the comment.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="px-4">

            <form onSubmit={handleSubmit} className="flex flex-col rounded border border-gray-950 p-4">
                <p className="font-semibold mb-3"> Got anything you want to add to the mix? </p>

                <textarea
                    name="content"
                    value={content}
                    onChange={(e) => {  
                        setContent(e.target.value); 
                        setError(null);
                    }}
                    placeholder="Write your comment here..."
                    disabled={submitting}
                    className="border border-gray-500 rounded-md p-2 mb-2 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
                    />
                {error && <p className="error">{error}</p>}

                <div className="ml-auto">
                    <Button
                        type="submit"
                        disabled={submitting}
                        >
                        {submitting ? "Adding..." : "Add Comment"}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default AddCommentForm;