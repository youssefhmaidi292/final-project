 const mongoose=require('mongoose')

 const userschema=new mongoose.Schema({
    name:{type:String,minlength:3,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true,minlength:8},
    phone:{type:String},
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    isadmin:{type:Boolean,default:false},
    isblocked:{type:Boolean,default:false}
 },{timestamps: true,versionKey:false})

const usermodel=mongoose.model('user',userschema)
module.exports=usermodel