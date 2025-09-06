const { createpaypal, capturepaypal } = require('../controllers/paypal');
const verifyUser = require('../middlewear/verifyuser');
const paypalRouter=require('express').Router()

paypalRouter.post('/create', verifyUser, createpaypal);
paypalRouter.post('/capture/:orderId', verifyUser, capturepaypal);

module.exports = paypalRouter;  