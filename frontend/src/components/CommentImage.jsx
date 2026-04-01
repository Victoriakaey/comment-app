import { useState } from "react";

function CommentImage({ image, author }) {

    const [showImage, setShowImage] = useState(false);
    const [hasImageError, setHasImageError] = useState(false);
    
    if (!image) return null;

    const toggleImage = () => {
        setShowImage(prev => !prev);
    };

    const handleImageError = () => {
        setHasImageError(true);
    };

    return (
        <div className="">
            <button
                onClick={toggleImage}
                className="text-sm text-blue-500 hover:underline hover:cursor-pointer"
            >
                {showImage ? "Hide Image" : "Show Image"}
            </button>
            {showImage && (
                <div>
                    {hasImageError ? (
                        <p className="text-sm text-red-500">Failed to load image.</p>
                    ) : (
                        <img
                            src={image}
                            alt={`Comment by ${author}`}
                            className="max-h-64 max-w-full object-contain"
                            onError={handleImageError}
                        />
                    )}
                </div>
            )}
        </div>
    );
}

export default CommentImage;