const mongoose =require("mongoose");
//Define the strusture of a user 
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{type:String,
        required:true,
    },
    age:{ 
        type:Number,
        required:true,
    },
})
// create and export the user model 
module.exports=mongoose.model("User",userSchema);