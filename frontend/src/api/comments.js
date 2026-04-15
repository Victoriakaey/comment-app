import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000/api/';

const normalizeComment = (comment) => ({
    id: Number(comment.id),
    author: comment.author ?? "Anonymous",
    content: comment.text ?? "",
    date: comment.date ?? "Unknown",
    likes: Number(comment.likes) || 0,
    image: comment.image ?? null,
})

export const getComments = async ({ sort = 'date', order = 'desc' } = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}comments/`, {
      params: { sort, order },
    });
    return response.data.comments.map(normalizeComment);
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }
};

export const createComment = async (commentData) => {
  try {
    const response = await axios.post(`${BASE_URL}comments/`, commentData);
    return normalizeComment(response.data);
  } catch (error) {
    console.error('Error creating comment:', error);
    throw error;
  }
};

export const updateComment = async (id, updatedData) => {
  try {
    const response = await axios.patch(`${BASE_URL}comments/${id}/`, updatedData);
    return normalizeComment(response.data);
  } catch (error) {
    console.error('Error updating comment:', error);
    throw error;
  }
};

export const deleteComment = async (id) => {
  try {
    await axios.delete(`${BASE_URL}comments/${id}/`);
  } catch (error) {
    console.error('Error deleting comment:', error);
    throw error;
  }
};
