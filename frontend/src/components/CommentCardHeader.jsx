import Button from "./common/Button";

const CommentCardHeader = ({ author, onEditStart, onDelete }) => {
    return (
        <div className="flex justify-between mb-3">
            <p className="font-semibold">{author}</p>

            <div className="flex gap-1">
                <Button
                    onClick={onEditStart}
                >
                    Edit
                </Button>
                
                <Button
                    color="red"
                    onClick={onDelete}
                >
                    Delete
                </Button>
            </div>

        </div>
    );
}

export default CommentCardHeader;