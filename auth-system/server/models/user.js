import mongoose, { Schema } from "mongoose";

const userschema= new Schema({
    username:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    role:{
        type:String,
    enum:["admin","seller","buyer"],
    default:"buyer"
    }
})

const userModel=mongoose.model("user",userschema)

export default userModel