 const mongoose=require('mongoose')

 const orderschema=new mongoose.Schema({
   user:{type:mongoose.Types.ObjectId,ref:'user'},
   products:[{product:{type:mongoose.Types.ObjectId,ref:'product'},quantity:Number,_id:false}],
   status:{type:String,enum:['pending','done','cancelled'],default: 'pending'}
 },{timestamps: true,versionKey:false})

const ordermodel=mongoose.model('order',orderschema)
module.exports=ordermodel 