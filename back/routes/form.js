const formRouter=require('express').Router()
const {createform,getallforms}=require('../controllers/form')
const verifyadmin = require('../middlewear/verifyadmin')
const verifyuser = require('../middlewear/verifyuser')

formRouter.post('/',verifyuser,createform)
formRouter.get('/',verifyadmin,getallforms)

module.exports=formRouter