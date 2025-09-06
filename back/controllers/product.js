const productmodel=require('../models/product')

async function createprod (req,res) {
    const newproduct=await productmodel.create(req.body)
    res.json({status:'success',data:newproduct})
}

async function getallprod (req,res) {
    const allproduct=await productmodel.find()
    res.json({status:'success',data:allproduct})
}

async function getprodbyid (req,res) {
    const product=await productmodel.findById(req.params.id)
    res.json({status:'success',data:product})
}

async function deleteprod (req,res) {
    const product=await productmodel.findByIdAndDelete(req.params.id)
    res.json({status:'success',data:product})
}

async function updateprod(req, res){

    const product = await productmodel.findByIdAndUpdate(
        req.params.id,
        { $set: req.body},
        { returnDocument: "after" }
    );
    res.json({ status: 'success', data: product });
}



module.exports={createprod,getallprod,getprodbyid,deleteprod,updateprod}