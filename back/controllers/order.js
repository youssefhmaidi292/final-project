const ordermodel=require('../models/order')

async function createorder(req,res) {
    const user=req.user._id
    const neworder=await ordermodel.create({user:user,...req.body})
    res.json({status:'sucess',data:neworder})
}

async function cancelOrder(req,res) {
    const cancelorder=await ordermodel.findByIdAndUpdate(req.params.id,{status:'cancelled'})
    res.json({status:'success',data:cancelorder})
}

async function  updateorder(req,res) {
    const updateorder=await ordermodel.findByIdAndUpdate(req.params.id,{ $set: req.body},{ returnDocument: "after" });
    res.json({status:'sucess',data:updateorder})
}

async function getallorders (req,res) {
    const allorders=await ordermodel.find().populate('user',{path:'products',populate:'product'})
    res.json({status:'sucess',data:allorders})
}

async function getuserorders(req,res) {
    const userorder=await ordermodel.find({user:req.user._id})
    res.json({status:'sucess',data:userorder})
}

async function getpendingorder(req,res) {
    const pendingorder=await ordermodel.find({status:'pending'})
    res.json({status:'sucess',data:pendingorder})
}

async function getcancelledorder(req,res) {
    const cancelledorder=await ordermodel.find({status:'cancelled'})
    res.json({status:'sucess',data:cancelledorder})
}




module.exports={createorder,cancelOrder,updateorder,getallorders,getuserorders,getpendingorder,getcancelledorder}

