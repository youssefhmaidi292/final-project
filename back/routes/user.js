const userRouter=require('express').Router()
const {register,login,getuser}=require('../controllers/user')
const verifyadmin = require('../middlewear/verifyadmin')
const verifyuser = require('../middlewear/verifyuser')


userRouter.post('/register',register) 
userRouter.post('/',login)
userRouter.get('/profile', verifyuser, getuser);


module.exports=userRouter
 