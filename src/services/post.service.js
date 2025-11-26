//1

import postRepository from '../repositories/post.repositories.js';

class PostService {
    async createPost(author, data) {
        return await postRepository.createPost({...data, author});
    }

    async getPostById(id) {
        const post = await postRepository.findPostById(id);
        if (!post) {
            throw new Error(`Post with id ${id} not found`)
        }
        return post;
    }

    async addLike(postId) {
        const post = await postRepository.addLike(postId);
        if (!post) {
            throw new Error(`Post with id ${postId} not found`)
        }
        return post;
    }

    async getPostsByAuthor(author) {
        const post = await postRepository.getPostsByAuthor(author);
        if (!post) {
            throw new Error(`Post with id ${author} not found`)
        }
        return post;
    }

    async addComment(postId, commenter, message) {
       const post = await postRepository.addComment(postId, commenter, message);
       if (!post) {
           throw new Error(`Post with id ${postId} not found`)
       }
       return post;
    }

    async deletePost(postId) {
        const post = await postRepository.deletePost(postId);
        if (!post) {
            throw new Error(`Post with id ${postId} not found`)
        }
        return post;
    }

    async getPostsByTags(tagsString) {
        return await postRepository.getPostsByTags(tagsString);
    }

    async getPostsByPeriod(dateFrom, dateTo) {
        return await postRepository.getPostsByPeriod(dateFrom, dateTo);
    }

    async updatePost(postId, data) {
        return await postRepository.updatePost(postId, data);
    }
}

export default new PostService()