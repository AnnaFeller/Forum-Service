import postService from "../services/post.service.js";

class PostController {
    async createPost(req, res, next) {
        try {
            const post = await postService.createPost(req.params.author, req.body);
            return res.status(201).json(post);
        } catch (error) {
            return next(error);
        }
    }

    async getPostById(req, res, next) {
        try {
            const post = await postService.getPostById(req.params.id);
            return res.json(post);
        } catch (error) {
            return next(error);
        }
    }

    async deletePost(req, res, next) {
        try {
            const post = await postService.deletePost(req.params.id);
            return res.json(post);
        } catch (error) {
            return next(error);
        }
    }
    async updatePost(req, res, next){
        try{
            const post = await postService.updatePost(req.params.id, req.body);
        return res.json(post);
        }catch (error) {
            return next(error);
        }

    }

    async getPostsByAuthor(req, res, next){
        try{
            const post = await postService.getPostsByAuthor(req.params.author);
            return res.json(post);
        }catch (error) {
            return next(error);
        }
    }
    async addLike(req, res, next){
        try {
            const post = await postService.addLike(req.params.id);
            return res.json(post);
        }catch (error) {
            return next(error);
        }
    }

    async addComment(req, res, next){
try {
    const post = await postService.addComment(req.params.id, commenter, message);
    return res.json(post);
}catch (error) {
    return next(error);
}
    }

    async getPostsByTags(req, res, next){
        try{
            const tags = req.params.tags;
            const post = await postService.getPostsByTags(tags);
            return res.json(post);
        }catch (error) {
            return next(error);
        }
    }
    async getPostsByPeriod(req, res, next) {
        try{
            const {from, to} = req.query;
            const post = await postService.getPostsByPeriod(from, to);
            return res.json(post);
        }catch (error) {
            return next(error);
        }
    }

    }

export default new PostController()