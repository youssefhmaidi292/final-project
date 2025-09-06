const ratemodel = require('../models/rate');

async function addrating(req,res) {
    const user=req.user._id
    const rating = req.body;
    const product = req.body.product;
    const existrate = await ratemodel.findOne({ user, product });
       if (existrate) {
       return res.status(400).json({status:'fail',message: 'already dated this product'})
   }
    const newrate = await ratemodel.create({ ...rating,product,user });
    res.json({status:'success',data:newrate})
}

async function deleterate(req,res){
    const deleterate=await ratemodel.findByIdAndDelete(req.params.id)
    res.json({status:'success',data:deleterate})
}

async function updaterate(req,res) {
    const updaterate=await ratemodel.findByIdAndUpdate(req.params.id,{ $set: req.body},{ returnDocument: "after" }) 
    res.json({status:'success',data:updaterate})
}

async function getallrates(req,res){
    const getallrates=await ratemodel.find()
    res.json({status:'success',data:getallrates})
}
 
async function getuserrates(req,res) {
    const getuserrates=await ratemodel.find({user:req.user._id})
    res.json({status:'success',data:getuserrates})
} 

async function getproductrates(req,res) {
    const getproductrates=await ratemodel.find({product:req.params.id})
    res.json({status:'success',data:getproductrates})
}

async function getallrates(req,res){
    const getallrates=await ratemodel.find()
    res.json({status:'success',data:getallrates})
}



module.exports={addrating,deleterate,updaterate,getallrates,getuserrates,getproductrates,getallrates}