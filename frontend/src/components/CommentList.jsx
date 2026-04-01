import CommentCard from "./CommentCard";

const CommentList = ({ 
    comments, 
    editingCommentId, 
    editedContent, 
    onEditedContentChange, 
    onEditStart, 
    onEditCancel, 
    onEditSave, 
    onDelete, 
}) => {
    if (comments.length === 0) {
        return <p>No comments available.</p>;   
    }

    return (
        <div className="px-4">
            {comments.map((comment) => (
                <CommentCard
                    key={comment.id}
                    comment={comment}
                    isEditing={editingCommentId === comment.id}
                    editedContent={editedContent}
                    onEditedContentChange={onEditedContentChange}
                    onEditStart={() => onEditStart(comment)}
                    onEditCancel={onEditCancel}
                    onEditSave={() => onEditSave(comment.id)}
                    onDelete={() => onDelete(comment.id)}
                />
            ))}
        </div>
    );
};

export default CommentList;