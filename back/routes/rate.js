const rateRouter=require('express').Router()
const {addrating,deleterate,updaterate,getuserrates,getproductrates,getallrates}=require('../controllers/rate')
const verifyadmin = require('../middlewear/verifyadmin')
const verifyuser = require('../middlewear/verifyuser')


rateRouter.post('/',verifyuser,addrating)
rateRouter.put('/:id',verifyuser,updaterate)
rateRouter.delete('/:id',verifyuser,deleterate)
rateRouter.get('/user', verifyuser, getuserrates) 
rateRouter.get('/product/:id', verifyuser, getproductrates)
rateRouter.get('/rates', verifyadmin, getallrates)

module.exports=rateRouter
