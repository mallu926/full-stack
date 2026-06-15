var cors=require('cors')
const express=require("express")
const mongoose=require("mongoose") 
require("dotenv").config()

const app=express()
const port=process.env.PORT ;

 
 const {createacc,loginacc}=require("./controller/user");
const { createnotebook,gettallnotes, updatenotebook,deleteNotebook } = require("./controller/notebook");
const authcheck=require("./middleware/auth")
app.use(express.json( ))
app.use(cors())

mongoose.connect(process.env.MONGO_URL)
.then((r)=>{
    console.log("db is connected") 
app.listen(port,()=>{
    console.log(`server is running port number ${port}`)
})

})
.catch((e)=>{
    console.log(e.message)
})

app.post("/create",createacc)
app.post("/login",loginacc)
app.post("/notes/create",authcheck,createnotebook)
app.get("/notes/all",gettallnotes)
app.put("/notes/update/:id",updatenotebook)
app.delete("/notes/delete/:id",deleteNotebook)
