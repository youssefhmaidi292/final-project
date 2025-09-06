const express=require('express')
const app=express()
require('dotenv').config()
const ConnectToDB=require('./lib/ConnectToDB')
const userRouter=require('./routes/user')
const productRouter = require('./routes/product')
const path=require('path')
const orderRouter = require('./routes/order')
const rateRouter = require('./routes/rate')
const commentRouter = require('./routes/comment')
const formRouter = require('./routes/form')
const paypalRouter = require('./routes/Paypal')
const cors = require('cors');
const uploads=require('./middlewear/uploads')
const striperouter = require('./routes/stripe')

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname,"uploads")))
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)
app.use('/api/order',orderRouter)
app.use('/api/rate',rateRouter)
app.use('/api/comment',commentRouter)
app.use('/api/contact',formRouter)
app.post('/api/uploads',uploads.single("image"),function(req,res){
    try {
        console.log(req.file)
        res.json(req.file)
        
    } catch (error) {
        console.log('failed to uploads')
    }
})
app.use('/api/payment',paypalRouter)
app.use('/api/Payment',striperouter)


app.listen(process.env.PORT,()=>{
    ConnectToDB()
    console.log('server is running')
})
  