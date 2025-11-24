//1

class PostService {
    async createPost(author,date) {
        //TODO add post. data
        throw new Error('not implemented')
    }

     async getPostById(id) {
        //todo return post by id
        throw new Error('not implemented')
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

