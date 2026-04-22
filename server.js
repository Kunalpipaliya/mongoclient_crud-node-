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
    res.render("app.ejs",{data})
})


app.get("/createData",(req,res)=>{
    const data=req.query
    student.insertOne(data) 
    res.redirect("/")

})

app.get("/delete/:deleteId",(req,res)=>{
    const id=req.params.deleteId

    student.deleteOne({_id:new objId(id)})
    res.redirect("/")
})


app.listen("3001")