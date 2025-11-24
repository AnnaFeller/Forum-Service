import Post from "../models/post.model.js";

export function createPost(postData) {
    return Post.create(postData)
}

export function getPostById(postId) {
    return Post.findById(postId)
}