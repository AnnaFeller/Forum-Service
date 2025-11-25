//1

import * as repo from "../repositories/post.repositories.js";

class PostService {
    async createPost(author,date) {
        return await repo.createPost({author, ...date});
    }

     async getPostById(id) {
        return await repo.getPostById(id);
     }

     async addLike(postId) {
        //todo add like to post by id
        throw new Error('not implemented')
     }

     async getPostByAuthor(author) {
        //  Todo return post by author
        throw new Error('not implemented')
     }

     async addComment(postId, commenter,message) {
     //todo add comment to post by id
        throw new Error('not implemented')
     }
     async deletePost(postId) {
     //todo delete post by id
        throw new Error('not implemented')
     }
     async getPostByTags(tagsString) {
  //todo find post by id
        throw new Error('not implemented')
     }

     async getPostsByPeriod(dateFrom, dateTo) {
        //todo post by period
        throw new Error('not implemented')
     }
     async updatePost(postId,date) {
        //todo update post
        throw new Error('not implemented')
     }
}

export default new PostService()

