const jwt=require('jsonwebtoken');
const usermodel = require('../models/user');

async function verifyuser (req,res,next) {
    const token=req.headers.authorization
    console.log(token )
    if (!token) {
        return res.status(403).json('forbiden')
    }
    const decode=jwt.verify(token,process.env.jwt)
    if (!decode) {
        return res.status(403).json('forbiden')}
                const user=await usermodel.findById(decode.id)
        
        req.user=user
    next()   
}

module.exports=verifyuser