import CommentImage from "./CommentImage";
import CommentEditor from "./CommentEditor";
import CommentCardHeader from "./CommentCardHeader";

const formatDate = (value) => {
    if (!value) return "Unknown";
    const date = new Date(value);
    return isNaN(date.getTime()) ? "Unknown" : date.toLocaleString();
};

const CommentCard = ({
    comment,
    isEditing,
    editedContent,
    onEditedContentChange,
    onEditStart,
    onEditCancel,
    onEditSave,
    onDelete,
}) => {
    return (
    <div key={comment.id} className="mb-4 p-4 border rounded">

        <CommentCardHeader 
            author={comment.author} 
            onEditStart={onEditStart} 
            onDelete={onDelete} 
        />

        {isEditing ? (
            <CommentEditor
                editedContent={editedContent}
                onEditedContentChange={onEditedContentChange}
                onEditCancel={onEditCancel}
                onEditSave={onEditSave}
            />

        ) : (
            <p>{comment.content}</p>
        )}

        <CommentImage
            image={comment.image}
            author={comment.author}
        />

        <div className="flex justify-between mt-1">
            <p className="text-sm text-gray-500">{formatDate(comment.date)}</p>
            <p className="text-sm text-gray-500">Likes: {comment.likes}</p>
        </div>

    </div>
                           
    );
}

export default CommentCard;