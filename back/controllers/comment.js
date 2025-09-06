const commentmodel=require('../models/comment')

async function writecomment(req,res) {
    const user=req.user._id
    const comment = req.body.comment;
    const product = req.body.product;
    const existcomment= await commentmodel.findOne({user:user,product:product}) 
    if (existcomment) {
        return res.status(400).json({status:'fail',message: 'already commented on this product'})
    }
    const newcomment =await commentmodel.create({ comment,product,user })
    console.log('res')
    res.json({status:'sucess',data:newcomment})
}

async function deletecomment(req,res){
    const deletecomment=await commentmodel.findByIdAndDelete(req.params.id)
    res.json({status:'sucess',data:deletecomment})
}
 
async function updatecomment(req,res) {
    const updatecomment=await commentmodel.findByIdAndUpdate(req.params.id,{comment: req.body.comment }) 
    res.json({status:'sucess',data:updatecomment})
}

async function getallcomments(req,res){
    const getallcomments=await commentmodel.find()
    res.json({status:'sucess',data:getallcomments})
}

async function getusercomments(req,res) {
    const getusercomments=await commentmodel.find({user:req.user._id})
    res.json({status:'sucess',data:getusercomments})
}

async function getproductcomments(req,res) {
    const getproductcomments=await commentmodel.find({product:req.params.productId}).populate("user")
    res.json({status:'sucess',data:getproductcomments})
}


module.exports={writecomment,deletecomment,updatecomment,getallcomments,getusercomments,getproductcomments}