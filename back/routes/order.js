const orderRouter=require('express').Router()
const {createorder,cancelOrder,updateorder,getallorders,getuserorders,getpendingorder,getcancelledorder}=require('../controllers/order')
const verifyadmin = require('../middlewear/verifyadmin')
const verifyuser = require('../middlewear/verifyuser')

orderRouter.post('/',verifyuser,createorder)
orderRouter.put('/cancel/:id',verifyuser,cancelOrder)
orderRouter.put('/update/:id',verifyuser,updateorder)
orderRouter.get('/orders',verifyadmin,getallorders)
orderRouter.get('/pending',verifyadmin,getpendingorder)
orderRouter.get('/cancelled',verifyadmin,getcancelledorder)
orderRouter.get('/:id',verifyuser,getuserorders)

module.exports=orderRouter