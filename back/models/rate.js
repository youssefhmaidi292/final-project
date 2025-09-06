 const mongoose=require('mongoose')

 const rateschema=new mongoose.Schema({
   user:{type:mongoose.Types.ObjectId,ref:'user'},
   product:{type:mongoose.Types.ObjectId,ref:'product',required:true},
   rating:{type: Number, required: true, min: 1, max: 5}
 },{timestamps: true,versionKey:false})

const ratemodel=mongoose.model('rate',rateschema)
module.exports=ratemodel
