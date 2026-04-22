const { log } = require("console")
const express=require("express")
const app=express()

const mongoClient=require("mongodb").MongoClient
const objId=require("mongodb").ObjectId

const client=new mongoClient('mongodb://localhost:27017/')
client.connect()
.then(()=>{
    console.log("connection success");
    
})
.catch((err)=>{
    console.log(err);
    
})
const database=client.db('AIB')
const student=database.collection('characters')

app.get("/",async(req,res)=>{
    const data=await student.find().toArray()
    res.render("app.ejs",{data,editData:null})
})


app.get("/createData",async(req,res)=>{
    const data=req.query
    if(data.id!=="")
    {
       await student.updateOne({_id:new objId(data.id)},{$set:data})
    }
    else{

       await student.insertOne(data) 
    }
    res.redirect("/")

})

app.get("/delete/:deleteId",(req,res)=>{
    const id=req.params.deleteId

    student.deleteOne({_id:new objId(id)})
    res.redirect("/")
})

app.get("/update/:updateId",async(req,res)=>{
    const id=req.params.updateId
    const editData=await student.findOne({_id:new objId(id)})
    const data=await student.find().toArray()

    res.render("app.ejs",{editData,data})
})

app.listen("3001")