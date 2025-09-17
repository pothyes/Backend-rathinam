 const mongoose=require("mongoose")

 const UserSchema=new mongoose.Schema({

    title:{type:String , required:true},
    amount:{type:Number}
    
 })

 module.exports=mongoose.model("expenseTrackerDetails",UserSchema)