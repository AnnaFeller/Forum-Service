import mongoose from "mongoose";

const commentSchema =new mongoose.Schema({
    user:{type:String,required:true},
    message:{type:String,required:true},
    dateCreated:{type:Date,default:Date.now},
    likes:{type:Number,default:0},
})


const postSchema = new mongoose.Schema({
    _id:{type:Number, required: true},
    title:{type:String, required: true},
    content:{type:String, required: true},
    author:{type:String,required: true},
    dateCreated:{type:Date, default: Date.now},
    tags:{
        type:[String],
        required:true,
    },
    likes:{type:Number,default:0},
    comments:{type:[commentSchema],default:{}},
})

const Post = mongoose.model("Post",postSchema)
export default Post