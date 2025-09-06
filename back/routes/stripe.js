const express = require("express");
const striperouter = express.Router();   
const  Paymentstripe  = require("../controllers/stripe");
const verifyuser = require("../middlewear/verifyuser");

striperouter.post("/stripe-payment", verifyuser, Paymentstripe);

module.exports = striperouter;