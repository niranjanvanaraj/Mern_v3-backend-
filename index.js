const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

require('dotenv').config();  
const PORT =process.env.PORT;  

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("Mongo DB is connected"))
.catch((e)=>console.log(e))

const app = express();

app.use(cors({
    
}))
app.listen(PORT,()=>{
    console.log("connected sucessfully on port: http://localhost:" + PORT)
})

//model creation in mongodb cluster
const songs=mongoose.model("songs",{name:String})

//post data into mongodb
app.use(express.json())

app.post("/add",(req,res)=>{
    const added_data=songs.create(req.body)
    res.json(added_data)
    console.log(req.body)
})

app.get("/",(req,res)=>{
    res.send(order_details)
})

const order_details=[
{
    "order_id":"103",
    "order_location":"Pallipalayam",
    "order_status":"shipped",
    "order_payment":"cod",
    "order_price":"850",
    "order_name":"lokesh",
    "order_contact":"9976946574",
    "order_date":"22/12/2025",
    "order_time":"13:15",
    "shipped_date":"26/12/2025",
    "shipped_time":"05:00",
    "delivered_date":"30/12/2025",
    "delivered_time":"13:30",
    "shipment_location":"Trichengode",
    "transist_location":"Erode",
    "transist_date":"28/12/2025",
    "transist_time":"15:15",
    "order_product":"Cricket Bat",
    "product_img":"https://media.istockphoto.com/id/510874325/photo/cricket-bat-and-gloves-on-english-village-green.jpg?s=612x612&w=0&k=20&c=NtaqqmHwGUKqE1MG2yl_0_DAygdh_xEvEeWE3g-Mzdg="
}
,{
    "order_id":"104",
    "order_location":"Theni",
    "order_status":"delivered",
    "order_payment":"cod",
    "order_price":"1500",
    "order_name":"Priya",
    "order_contact":"9786504321",
    "order_date":"12/07/2007",
    "order_time":"12:10",
    "shipped_date":"12/07/2007",
    "shipped_time":"10:30",
    "delivered_date":"16/07/2007",
    "delivered_time":"16:00",
    "shipment_location":"madurai",
    "transist_location":"Theni",
    "transist_date":"14/07/2027",
    "transist_time":"10:00",
    "order_product":"Trigger headphones",
    "product_img":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdsrUYoN1EXCl0FXyu61Ew68pssFFFy2mEiM3qan8ToQ&s=10"
},{
    "order_id":"105",
    "order_location":"Rasipuram",
    "order_status":"shipped",
    "order_payment":"upi",
    "order_price":"799",
    "order_name":"sathish",
    "order_contact":"9845378610",
    "order_date":"10/10/2020",
    "order_time":"10:15",
    "shipped_date":"13/10/2020",
    "shipped_time":"08:45",
    "delivered_date":"20/10/2020",
    "delivered_time":"16:30",
    "shipment_location":"Salem",
    "transist_location":"Athur",
    "transist_date":"15/10/2020",
    "transist_time":"18:28",
    "order_product":"Socks",
    "product_img":"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSOZnZ2fqCOYOKUvUUA2zpp7fdVaVrA9k9pAcNpwYN52LsqWJTjnXG0efh-cA4zrW3U1O4UTjxMmFrPsZk0P6U-i9aWAxTOwgK_illZJMNyL8mPmUme25-EU3M"
}
]


const datas=mongoose.model("Userinfo",
    {
        name:{type:String, required:true}, 
        mail:String, 
        pass:{type:Number, unique:true}, 
        age:Number, 
        gender:String
    })
app.post("/name",async(req,res)=>{
    const add_name=await datas.create(req.body)
    res.json(add_name)
    console.log(req.body)
})
app.get("/name",async(req,res)=>{
    const res_name=await datas.find()
    res.send(res_name);
})

//Regristration.js
const registered_data = mongoose.model("studentinfo", 
    {
        name:String, 
        regno:String,
        dept:String,
        num:Number, 
        email:String
    })
app.post("/register",async(req,res)=>{
    const added_info=await registered_data.create(req.body)
    res.json(added_info)
    console.log(req.body)
})
app.get("/register", async(req,res)=>{
    const res_register = await registered_data.find();
    res.send(res_register);
})

//Datasharing.js
const product_schema=new mongoose.Schema(
    {
        id:Number,
        name:String, 
        price:Number ,
        ratting:Number
    })
const products= mongoose.model("products" ,product_schema)
app.post("/product",(req,res)=>{
    const post = products.create(req.body);
    res.json(post);
})
app.get("/product", async(req,res)=>{
    const get = await products.find();
    res.send(get);
})
app.get("/product/:id", async(req,res)=>{
    const get =await products.findOne({id:req.params.id})
    res.send(get)
})
app.put("/product/:id",async(req,res)=>{
    const put =await products.findOneAndUpdate
    (
        {id:req.params.id},req.body,{new:true}
    )
    res.json(put)
})
app.delete("/product/:id",async(req,res)=>{
    const del = await products.findOneAndDelete({id:req.params.id})
    res.json(del)
})

const model_schema=new mongoose.Schema({
    id:{type:Number, unique:true, required: true},
    name:String,
    stats:String,
    price:Number
})
const models=mongoose.model("models",model_schema)
app.post("/model",(req,res)=>{
    const post = models.create(req.body);
    res.json(post);
})

app.get("/model", async(req,res)=>{
    const get = await models.find();
    res.send(get);
})
app.get("/model/:id", async(req,res)=>{
    const get =await models.findOne({id:req.params.id})
    res.send(get)
})
app.put("/model/:id",async(req,res)=>{
    const put =await models.findOneAndUpdate
    (
        {id:req.params.id},req.body,{new:true}
    )
    res.json(put)
})
app.delete("/model/:id",async(req,res)=>{
    const del = await models.findOneAndDelete({id:req.params.id})
    res.json(del)
})