import {Schema, model, Types} from 'mongoose';

const userSchema = new Schema({
    login:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true
    },
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    roles: {
        type: [String],
        default: []
    }
})

export default model("User", userSchema,'users');