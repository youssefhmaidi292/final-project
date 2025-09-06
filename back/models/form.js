const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  name: {type: String,required: true},
  email: {type: String, required: true},
  ask: {type: String,required: true},
},{timestamps: true,versionKey:false})

const formmodel = mongoose.model('ask', formSchema);
module.exports=formmodel;