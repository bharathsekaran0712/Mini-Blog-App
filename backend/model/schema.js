const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
title:{
        type:String,
        required:true
    },

content:{
    type:String,
    required:true
},
isActive:{
    type:Boolean,
    default:true
}
},
{timestamps:true}
)

module.exports= mongoose.model("User",userSchema)

