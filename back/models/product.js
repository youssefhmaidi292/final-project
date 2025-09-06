 const mongoose=require('mongoose')


const productschema=new mongoose.Schema({
    title:{type:String,required:true},
    category:{type:String,enum:["Eco-Friendly Stationery","Eco Office Supplies","Eco Tech Accessories"]},
    subcategory:{type:String,enum:["Writing Tools","Paper Products","Folders & Organizers", "Other Stationery", "Desk Accessories", "Lighting","Seating & Cushions", "Storage", "Calendars & Planners", "Tech Accessories"]},
    description:{type:String},
    quantity:{type:Number,required:true},
    colors:{ type: String },
    price:{type:Number},
    image:{type:String,default:'/image.jpg'}
},{timestamps: true,versionKey:false})

const productmodel=mongoose.model('product',productschema)
module.exports=productmodel 