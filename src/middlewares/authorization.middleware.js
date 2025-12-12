import postService from "../services/post.service.js"

class Authorization {
    hasRole(role) { //проверяет has Role
        return (req, res, next) => req.principal.roles.includes(role.toUpperCase().trim) ? next() : res.status(403).send('Not authorized');
    }

    isOwner(paramName) {
        return (req, res, next) => req.params[paramName] === req.principal.username ? next() : res.status(403).send('Not owner');
    }

    isOwnerOrHasRole(paramName, role) {
        return (req, res, next) => {
            const isOwner = req.principal[paramName] === req.principal.username
            const hasRole = req.principal.roles.includes(role.toUpperCase().trim());
            return isOwner || hasRole ? next() : res.status(403).send('access denied');
        }
    }

    isPostAuthor(postIdParam){
        return async (req, res, next) => {
            const postId = req.params[postIdParam]
            const post = await postService.getPostById(postId)
            return post.author === req.principal.username ? next() : res.status(403).send('access denied');
        }
    }
 isPostAuthorOrHasRole(paramName, role) {
        return async (req, res, next) => {
        const postId = req.params[postIdParam]
        const post = await postService.getPostById(postId)
        const isOwner = post.author === req.principal.username
        const hasRole = req.principal.roles.includes(role.toUpperCase().trim());
        return isOwner || hasRole ? next() : res.status(403).send('access denied');
        }
 }
}

export default new Authorization()