 const mongoose=require('mongoose')
 
function ConnectToDB() {
    mongoose.connect(process.env.mong_DB,{dbName:process.env.DB_NAME})
    .then(()=>console.log('connected to db'))
    .catch((e)=>console.log(e.message))
}
module.exports = ConnectToDB;
