let mongoose=require("mongoose")
let express=require("express")
let cors=require("cors")
mongoose.connect("mongodb://localhost:27017/v25hfs2mern1db").then(()=>{
console.log("con ok")
}).catch(()=>{
    console.log("error in db con")
})
let usersch=new mongoose.Schema({
    "_id":String,
    "name":String,
    "place":String,
    "gen":String,
    "phno":String,
    "dob":Date
})
let um=mongoose.model("user",usersch)
let app=express()
app.listen(5000)
app.use(express.json())
app.use(cors())
app.post("/add",async(req,res)=>{
    try{
        let data=new um(req.body)
        await data.save()
        res.json({"msg":"data added"})

    }
    catch{
        res.json({"msg":"error in adding details"})
    }

})
app.get("/data",async(req,res)=>{
    try
    {
        let data=await um.find()
        res.json(data)

    }
    catch{
        res.json({"msg":"error in getting data"})
    }

})
app.get("/search/:id",async(req,res)=>{
    try{
        let data=await um.findById(req.params.id)
        res.json(data)

    }
    catch
    {
       res.json({"msg":"error in searching data"})  
    }
})
