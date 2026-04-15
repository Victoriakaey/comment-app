import { useState } from "react";
import CommentList from "./CommentList";
import AddCommentForm from "./AddCommentForm";
import { useComments } from "../hooks/useComments";
import { deleteComment, updateComment } from "../api/comments";
import SortDropdown from "./SortDropdown";
import { useSortParams } from "../hooks/useSortParams";

const CommentSection = () => {
    const { sortParams, updateSort } = useSortParams();
    const {comments, loading, error, fetchComments} = useComments(sortParams);
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editedContent, setEditedContent] = useState("");

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this comment?");
        if (!confirmDelete) return;

        try {
            await deleteComment(id);
            await fetchComments(); 
        } catch (err) {
            console.error('Error deleting comment:', err);
        }
    };

    const handleEditStart = (comment) => {
        setEditingCommentId(comment.id);
        setEditedContent(comment.content);
    }

    const handleEditCancel = () => {
        setEditingCommentId(null);
        setEditedContent("");
    }

    const handleEditSave = async (id) => {
        if (!editedContent.trim()) {
            alert("Comment content cannot be empty.");
            return;
        }

        try {
            await updateComment(id, { text: editedContent.trim() });
            setEditingCommentId(null);
            setEditedContent("");
            await fetchComments(); 
        } catch (err) {
            console.error('Error updating comment:', err);
        }
    }

    if (loading) return <div>Loading comments...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="h-full px-12">
            <h2 className="text-xl font-bold p-4">Comments</h2>
            
            <AddCommentForm onCommentAdded={fetchComments} />
            
            <SortDropdown 
                sort={sortParams.sort}
                order={sortParams.order}
                onChange={updateSort}
            />

            {comments.length === 0 ? (
                <p>No comments available.</p>
            ) : (
                <CommentList
                    comments={comments}
                    editingCommentId={editingCommentId}
                    editedContent={editedContent}
                    onEditedContentChange={setEditedContent}
                    onEditStart={handleEditStart}
                    onEditCancel={handleEditCancel}
                    onEditSave={handleEditSave}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}

export default CommentSection;