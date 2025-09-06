const usermodel=require('../models/user')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')


async function register(req,res) {
    const {email,phone,name,password,confirm_password}=req.body
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/.test(email)){
        return res.status(400).json({ status: 'fail', message: 'not a valid email' })
    }
    const existuser=await usermodel.findOne({email:email})
    if (existuser) {
        return res.status(400).json({status:'fail',message: 'email already exist'})
    }
    if (confirm_password!==password) {
        return res.status(400).json({status:'fail',message: 'Passwords do not match'})
    }

    const hashedpassword=bcrypt.hashSync(password,8)
    const newuser=await usermodel.create({email,phone,name,password:hashedpassword})
    return res.json({ status: 'success', data: newuser });
}

async function login(req,res){
    const{email,password}=req.body
    const existuser= await usermodel.findOne({email:email})
    if (!existuser) {
        return res.status(404).json({status:'fail',message: 'email does not exist'})
    }
     const ispasswordright=bcrypt.compareSync(password,existuser.password)
    if (!ispasswordright) {
        return res.status(400).json({ status: 'fail', message: 'something went wrong' });
    }
    const token=jwt.sign({id:existuser._id},process.env.JWT)
    res.json({status:'success',data:{token,user:existuser}})
}


async function getuser(req, res) {
  try {
    const user = await usermodel.findById(req.user.id).select('-password'); 
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports={register,login,getuser}