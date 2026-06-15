const jwt=require("jsonwebtoken")
require("dotenv").config()

const authcheck=async (req,res,next)=>{
  try{
    const token =req.headers.authorization
    if(!token){
        throw new Error("token is not found");
    }
    const usercheck= await jwt.verify(token,process.env.SECRET_KEY)
    if(!usercheck){
        throw new Error("token is invalid")
    }
    next()

  }catch(error){
    res.status(401).send(error.message)
  }
      
}
module.exports=authcheck