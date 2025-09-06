const jwt=require('jsonwebtoken');
const usermodel = require('../models/user');

async function verifyadmin (req,res,next) {
    const token=req.headers.authorization
    if (!token) {
        return res.status(403).json('forbiden')
    }
    const decode=jwt.verify(token,process.env.jwt)
    if (!decode) {
        return res.status(403).json('forbiden')}
        const user=await usermodel.findById(decode.id)
        if (!user.isadmin) {
        return res.status(403).json('forbiden')}
    req.useer=user
    next()   
}

module.exports=verifyadmin 