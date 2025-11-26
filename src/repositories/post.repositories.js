import Post from '../models/post.model.js';

class PostRepository {
    async createPost(postData){
        const post = new Post(postData);
        return post.save();
    }

    async findPostById(id) {
        return Post.findById(id);
    }

    async deletePost(id) {
        return Post.findByIdAndDelete(id);
    }
    async updatePost(id, postData){
        return Post.findByIdAndUpdate(id,postData,{new:true})
    }
    async addLike(postId){
        return Post.findByIdAndUpdate(
            postId,
            {$inc: {likes: 1}},
            {new: true}
        )
    }
    async getPostsByAuthor(author){
        return Post.find({author:author})
    }
    async addComment(postId, commenter, message){
        return Post.findByIdAndUpdate(postId,
            {
                $push:{comments:{user:commenter, message, dateCreated: new Date()}
            }
    },{new:true})}

    async getPostsByTags(tagsString){
        const tags = tagsString.split(',');
        return Post.find({ tags: { $in: tags } });
    }

    async getPostsByPeriod(dateFrom, dateTo) {
        return Post.find({
            dateCreated: {
                $gte: new Date(dateFrom),
                $lte: new Date(dateTo)
            }
        });
    }
}

export default new PostRepository();