const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const LeadSchema = new mongoose.Schema({
  name:String,
  mobile:String,
  service:String
});

const Lead = mongoose.model("Lead", LeadSchema);

app.post("/lead", async(req,res)=>{
  await Lead.create(req.body);
  res.send({status:"success"});
});

app.listen(10000, ()=>{
  console.log("Server running on port 10000");
});
