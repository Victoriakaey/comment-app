import Button from "./common/Button";

const CommentEditor = ({
    editedContent,
    onEditedContentChange,
    onEditCancel,
    onEditSave,
}) => {
    return (
        <div>
            <textarea
                name="editedContent"
                className="w-full p-2 mb-1 border rounded"
                value={editedContent}
                onChange={(e) => onEditedContentChange(e.target.value)}
            />
            <div className="flex gap-1 justify-end">
                <Button
                    color="gray"
                    variant="filled"
                    onClick={onEditCancel}
                >
                    Cancel
                </Button>

                <Button
                    variant="filled"
                    onClick={onEditSave}
                >
                    Save
                </Button>

            </div>
        </div>
    );
};

export default CommentEditor;