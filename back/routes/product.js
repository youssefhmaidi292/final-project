const productRouter=require('express').Router()
const {createprod,getallprod,getprodbyid,deleteprod,updateprod}=require('../controllers/product')
const upload = require('../middlewear/uploads')
const verifyadmin = require('../middlewear/verifyadmin')
const verifyuser = require('../middlewear/verifyuser')

productRouter.post('/createproduct',verifyadmin,createprod)
productRouter.get('/products',getallprod)
productRouter.get('/:id',getprodbyid)
productRouter.delete('/:id',verifyadmin,deleteprod)
productRouter.put('/:id',verifyadmin,updateprod)
productRouter.post('/image',upload.single("image"),function(req,res){
    console.log(req.file)
})



module.exports=productRouter

