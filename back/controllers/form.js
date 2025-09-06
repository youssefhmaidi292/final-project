const formmodel=require('../models/form')

async function createform(req,res) {
    const { name, email, ask } = req.body;
    if (!name || !email || !ask) {
        return res.status(400).json({ error: "All fields are required" });
    }
    const newform=await formmodel.create({name,email,ask})
     return res.json({ status: 'success', data: newform });
}

async function getallforms(req,res){
    const allforms=await formmodel.find()
    res.json({status:'sucess',data:allforms})
}

module.exports={createform,getallforms} 