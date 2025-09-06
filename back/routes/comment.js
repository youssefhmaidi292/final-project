const commentRouter=require('express').Router()
const {writecomment,deletecomment,updatecomment,getallcomments,getusercomments,getproductcomments}=require('../controllers/comment')
const verifyadmin = require('../middlewear/verifyadmin')
const verifyuser = require('../middlewear/verifyuser')

commentRouter.post('/',verifyuser,writecomment)
commentRouter.delete('/:id',verifyuser,deletecomment)
commentRouter.put('/:id',verifyuser,updatecomment)
commentRouter.get('/comments',verifyadmin,getallcomments)
commentRouter.get('/user',verifyuser,getusercomments)
commentRouter.get('/product/:productId',verifyuser,getproductcomments)


module.exports=commentRouter