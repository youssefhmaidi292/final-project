const mongoose=require('mongoose')

const paymentschema=new mongoose.Schema({
    email:{type:mongoose.Types.ObjectId,ref:'user'},
    order:{type:mongoose.Types.ObjectId,ref:'order'},
    method: { type: String,required:true,enum: ['credit_card', 'edinar'] },
    status: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' }
},{timestamps: true,versionKey:false})

const paymentmodel=mongoose.model("payment",paymentschema)
module.exports=paymentmodel