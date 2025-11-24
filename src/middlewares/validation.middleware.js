import Joi from 'joi'
import { ApiError } from './error.middleware.js'

const schemas = {
    createPost: Joi.object({
    title: Joi.string().required(),
       content: Joi.string().required(),
        tags: Joi.array().items(Joi.string())
})
}

const validate = schemaName => (req, res, next) => {
    const schema = schemas[schemaName]
    if (!schema) {
        return next(new ApiError(`Schema not found: ${schemaName}`, 500))
    }

    const { error } = schema.validate(req.body);
    if (error) {
        // Pass validation error to the global error handler
        return next(new ApiError(error.details[0].message, 400))
    }

    return next();
}

export default validate
